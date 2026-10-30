-- Preserve existing cover images while adding an atomic five-photo gallery.
alter table public.spares add column if not exists photos jsonb not null default '[]'::jsonb
  check (jsonb_typeof(photos) = 'array' and jsonb_array_length(photos) <= 5);
update public.spares
set photos = jsonb_build_array(jsonb_build_object('url', image_url, 'storage_path', storage_path))
where image_url is not null and photos = '[]'::jsonb;
