-- =====================================================================
--  فرحتي — مكتبة الميديا (شغّلها مرة واحدة في SQL Editor)
--  1) أعمدة الحجم والنوع والمسار على invitation_media
--  2) حدود البكت: 25 ميجا للملف + أنواع مسموحة
--  3) سياسات التخزين: كل ملف لازم يكون جوه مجلد دعوة موجودة
--  مفيش أي مفتاح سري هنا — الحماية كلها من RLS.
-- =====================================================================

-- ---------- 1. أعمدة الميديا ----------
alter table public.invitation_media add column if not exists path        text;
alter table public.invitation_media add column if not exists size_bytes  bigint not null default 0;
alter table public.invitation_media add column if not exists mime        text;

comment on column public.invitation_media.path is 'مسار الملف جوه البكت: <invitation_id>/<kind>-<rand>.<ext>';

-- ---------- 2. حدود البكت ----------
-- 25 ميجا سقف الملف الواحد (الفيديو)، والصور بتتحقق من 5 ميجا في الواجهة كمان
update storage.buckets
   set file_size_limit = 26214400,
       allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif',
                                  'video/mp4','video/quicktime','video/webm','video/x-m4v']
 where id = 'invitation-media';

-- ---------- 3. سياسات التخزين على مستوى المجلد ----------
-- القراءة عامة (الدعوة عامة)، والكتابة للمالك بس، وجوه مجلد دعوة موجودة بس.
drop policy if exists media_storage_public_read on storage.objects;
create policy media_storage_public_read on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'invitation-media');

drop policy if exists media_storage_admin_write on storage.objects;
create policy media_storage_admin_write on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'invitation-media'
    and public.is_admin()
    and exists (
      select 1 from public.invitations i
       where i.id::text = (storage.foldername(name))[1]
    )
  );

drop policy if exists media_storage_admin_update on storage.objects;
create policy media_storage_admin_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'invitation-media'
    and public.is_admin()
    and exists (
      select 1 from public.invitations i
       where i.id::text = (storage.foldername(name))[1]
    )
  );

drop policy if exists media_storage_admin_delete on storage.objects;
create policy media_storage_admin_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'invitation-media'
    and public.is_admin()
    and exists (
      select 1 from public.invitations i
       where i.id::text = (storage.foldername(name))[1]
    )
  );

-- تأكيد سريع
select id, file_size_limit, allowed_mime_types from storage.buckets where id = 'invitation-media';
