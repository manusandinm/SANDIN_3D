-- Consultas que llegan desde el formulario de la web.
-- Ya aplicado en el proyecto Supabase SANDIN_3D (amagtqwnuwzgdcrudpja).

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  company     text check (char_length(company) <= 160),
  email       text not null check (char_length(email) <= 200 and email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  phone       text check (char_length(phone) <= 40),
  type        text check (char_length(type) <= 60),
  message     text not null check (char_length(message) between 10 and 4000),
  file_path   text check (char_length(file_path) <= 200),
  source      text not null default 'web',
  status      text not null default 'nuevo'
              check (status in ('nuevo', 'contactado', 'presupuestado', 'ganado', 'perdido'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- La web solo puede INSERTAR consultas nuevas. Nadie puede leerlas con la
-- clave pública: se consultan desde el panel de Supabase.
revoke all on public.leads from anon, authenticated;
grant insert on public.leads to anon;

create policy "web inserta consultas nuevas"
  on public.leads for insert to anon
  with check (status = 'nuevo' and source = 'web');

-- Bucket privado para bocetos / fotos adjuntos (máx. 4 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'lead-files', 'lead-files', false, 4194304,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif', 'application/pdf']
)
on conflict (id) do nothing;

-- La web solo puede SUBIR adjuntos a ese bucket (ni listar, ni leer, ni borrar)
create policy "web sube adjuntos de consultas"
  on storage.objects for insert to anon
  with check (bucket_id = 'lead-files');
