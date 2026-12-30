-- =====================================================================
--  فرحتي — سكيما Supabase (شغّلها مرة واحدة في SQL Editor)
--  المالك فقط يكتب. الزوار يقرأون الدعوات المنشورة فقط.
--  لا يوجد أي مفتاح سري هنا. الحماية كلها من RLS + Grants.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------- 1. جدول المالكين ----------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  created_at timestamptz not null default now()
);

-- ---------- 2. العملاء ----------
create table if not exists public.clients (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  phone      text,
  email      text,
  notes      text,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- 3. القوالب ----------
create table if not exists public.templates (
  id       text primary key,
  name_ar  text not null,
  name_en  text not null,
  css      text not null default '',
  theme    jsonb not null default '{}'::jsonb,
  demo     jsonb not null default '{}'::jsonb,
  active   boolean not null default true,
  position int not null default 0
);

-- ---------- 4. الدعوات ----------
create table if not exists public.invitations (
  id              uuid primary key default gen_random_uuid(),
  client_id       uuid references public.clients(id) on delete set null,
  slug            text not null unique,
  template_id     text references public.templates(id) on delete set null,
  event_type      text not null default 'wedding'
                  check (event_type in ('wedding','engagement','birthday','anniversary','graduation','other')),
  name1           text not null default '',
  name2           text,
  tagline         text,
  starts_at       timestamptz not null,
  timezone        text not null default 'Africa/Cairo',
  venue           text,
  address         text,
  map_url         text,
  message         text,
  cover_url       text,
  video_url       text,
  music_url       text,
  music_enabled   boolean not null default false,
  reminder_hours  int not null default 24 check (reminder_hours in (1,3,24,48)),
  duration_hours  int not null default 4 check (duration_hours between 1 and 12),
  sections        jsonb not null default '[]'::jsonb,
  theme           jsonb not null default '{}'::jsonb,
  published       boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists invitations_published_idx on public.invitations (published) where published;
create index if not exists invitations_client_idx on public.invitations (client_id);

-- ---------- 5. ميديا الدعوة ----------
create table if not exists public.invitation_media (
  id            uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  kind          text not null default 'photo' check (kind in ('photo','video','music')),
  url           text not null,
  position      int not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists invitation_media_inv_idx on public.invitation_media (invitation_id, position);

-- =====================================================================
--  دوال مساعدة
-- =====================================================================

-- هل المستخدم الحالي مالك؟
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

-- updated_at تلقائي
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists invitations_touch on public.invitations;
create trigger invitations_touch before update on public.invitations
for each row execute function public.touch_updated_at();

-- اللينك ثابت للأبد: أي محاولة تغيير slug بعد الإنشاء تُرفض
create or replace function public.freeze_slug()
returns trigger language plpgsql as $$
begin
  if new.slug is distinct from old.slug then
    raise exception 'slug is permanent and cannot be changed';
  end if;
  return new;
end $$;

drop trigger if exists invitations_freeze_slug on public.invitations;
create trigger invitations_freeze_slug before update on public.invitations
for each row execute function public.freeze_slug();

-- =====================================================================
--  RLS
-- =====================================================================
alter table public.admins            enable row level security;
alter table public.clients           enable row level security;
alter table public.templates         enable row level security;
alter table public.invitations       enable row level security;
alter table public.invitation_media  enable row level security;

-- المالك يقرأ سطره في admins فقط
drop policy if exists admins_read_self on public.admins;
create policy admins_read_self on public.admins
  for select to authenticated
  using (user_id = auth.uid());

-- العملاء: المالك فقط (كل العمليات)
drop policy if exists clients_admin_all on public.clients;
create policy clients_admin_all on public.clients
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- القوالب: قراءة عامة للنشط، وإدارة للمالك
drop policy if exists templates_public_read on public.templates;
create policy templates_public_read on public.templates
  for select to anon, authenticated
  using (active);

drop policy if exists templates_admin_all on public.templates;
create policy templates_admin_all on public.templates
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- الدعوات: قراءة عامة للمنشور فقط، وإدارة كاملة للمالك
drop policy if exists invitations_public_read on public.invitations;
create policy invitations_public_read on public.invitations
  for select to anon, authenticated
  using (published);

drop policy if exists invitations_admin_all on public.invitations;
create policy invitations_admin_all on public.invitations
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ميديا الدعوة: قراءة عامة لميديا الدعوات المنشورة فقط
drop policy if exists media_public_read on public.invitation_media;
create policy media_public_read on public.invitation_media
  for select to anon, authenticated
  using (exists (
    select 1 from public.invitations i
    where i.id = invitation_media.invitation_id and i.published
  ));

drop policy if exists media_admin_all on public.invitation_media;
create policy media_admin_all on public.invitation_media
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- =====================================================================
--  Grants — Supabase ما بتمنحش صلاحيات تلقائيًا
-- =====================================================================
revoke all on public.admins, public.clients, public.templates,
              public.invitations, public.invitation_media from anon, authenticated;

grant select on public.templates, public.invitations, public.invitation_media to anon;
grant select, insert, update, delete on public.clients, public.templates,
      public.invitations, public.invitation_media to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- =====================================================================
--  Storage: bucket للميديا
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('invitation-media', 'invitation-media', true)
on conflict (id) do nothing;

drop policy if exists media_storage_public_read on storage.objects;
create policy media_storage_public_read on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'invitation-media');

drop policy if exists media_storage_admin_write on storage.objects;
create policy media_storage_admin_write on storage.objects
  for insert to authenticated
  with check (bucket_id = 'invitation-media' and public.is_admin());

drop policy if exists media_storage_admin_update on storage.objects;
create policy media_storage_admin_update on storage.objects
  for update to authenticated
  using (bucket_id = 'invitation-media' and public.is_admin());

drop policy if exists media_storage_admin_delete on storage.objects;
create policy media_storage_admin_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'invitation-media' and public.is_admin());

-- =====================================================================
--  القوالب الستة (نفس اللي في assets/templates.js)
-- =====================================================================
insert into public.templates (id, name_ar, name_en, position) values
  ('royal-luxury',      'ملكي فاخر',    'Royal luxury',        1),
  ('classic-romantic',  'كلاسيك رومانسي','Classic romantic',   2),
  ('minimal-modern',    'مينيمال حديث',  'Minimal modern',     3),
  ('floral',            'زهور',         'Floral',              4),
  ('gold-elegance',     'ذهبي أنيق',    'Gold elegance',       5),
  ('contemporary-arabic','عربي معاصر',  'Contemporary Arabic', 6)
on conflict (id) do update
  set name_ar = excluded.name_ar, name_en = excluded.name_en, position = excluded.position;

-- =====================================================================
--  تفعيل المالك (خطوة لمرة واحدة، بعد ما المالك يعمل حساب Auth)
--  ١) Authentication → Users → Add user (إيميل + كلمة سر) أو Sign up من الموقع.
--  ٢) شغّل السطر ده بعد ما تحط الإيميل مكان النص:
--
--  insert into public.admins (user_id, email)
--  select id, email from auth.users where email = 'OWNER_EMAIL_HERE'
--  on conflict (user_id) do nothing;
--
--  مفيش أي كلمة سر بتتحفظ هنا، ومفيش حساب عميل بيقدر يوصل لصفوف admins.
-- =====================================================================
