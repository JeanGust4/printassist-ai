-- Execute como proprietário do esquema, depois de schema.sql.
do $$
begin
  if not exists (select 1 from pg_catalog.pg_roles where rolname = 'printassist_app') then
    create role printassist_app nologin;
  end if;
end
$$;

grant usage on schema printassist, extensions to printassist_app;
grant select, insert, update on printassist.chunks to printassist_app;

drop policy if exists app_read on printassist.chunks;
drop policy if exists app_insert on printassist.chunks;
drop policy if exists app_update on printassist.chunks;
create policy app_read on printassist.chunks for select to printassist_app using (true);
create policy app_insert on printassist.chunks for insert to printassist_app with check (true);
create policy app_update on printassist.chunks for update to printassist_app using (true) with check (true);

-- Conceda printassist_app ao login dedicado criado no seu ambiente.
