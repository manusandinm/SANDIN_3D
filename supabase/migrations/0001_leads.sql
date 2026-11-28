-- Consultas que llegan desde el formulario de la web.
-- Ejecuta este script en Supabase → SQL Editor.

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  company     text,
  email       text not null check (char_length(email) <= 200),
  phone       text,
  type        text,
  message     text not null check (char_length(message) between 10 and 4000),
  file_path   text,            -- ruta del adjunto en Storage (bucket lead-files)
  source      text default 'web',
  status      text not null default 'nuevo' check (status in ('nuevo', 'contactado', 'presupuestado', 'ganado', 'perdido'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- RLS activado y SIN políticas públicas: nadie puede leer ni escribir con la
-- clave anónima. La web inserta desde el servidor con la service role key.
alter table public.leads enable row level security;

-- Bucket privado para bocetos/fotos adjuntos (máx. 4 MB)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'lead-files', 'lead-files', false, 4194304,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif', 'application/pdf']
)
on conflict (id) do nothing;
