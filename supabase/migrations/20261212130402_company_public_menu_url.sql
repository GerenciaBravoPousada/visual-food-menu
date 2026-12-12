alter table public.companies
  add column public_menu_url text,
  add column public_menu_url_enabled boolean not null default false,
  add constraint companies_public_menu_https check (
    (public_menu_url is null and not public_menu_url_enabled) or
    (public_menu_url is not null and length(public_menu_url) <= 1024
     and public_menu_url ~ '^https://([a-z0-9]([a-z0-9-]*[a-z0-9])?[.])+[a-z][a-z0-9-]+(/[^[:space:]<>"]*)?$'
     and public_menu_url !~ '^https://([^/]+[.])?vercel[.]app(/|$)')
  );

create unique index companies_active_menu_url
  on public.companies (rtrim(public_menu_url, '/'))
  where public_menu_url_enabled;

update public.companies set public_menu_url = case slug
  when 'iconiko' then 'https://www.iconiko.com.br/menu-online'
  when 'iconiko-rodizio' then 'https://www.iconiko.com.br/menu-online-rodizio'
  when 'bravo-cafe' then 'https://www.obravocafe.com.br/menu-online'
  when 'lena-casa-italiana' then 'https://www.lenacasaitaliana.com.br/menu-online'
end, public_menu_url_enabled = slug <> 'iconiko-rodizio'
where slug in ('iconiko', 'iconiko-rodizio', 'bravo-cafe', 'lena-casa-italiana');
