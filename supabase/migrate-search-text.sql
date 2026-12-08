-- Execute como proprietário do esquema em bases criadas antes da coluna search_text.
-- Nas linhas antigas, content guarda a lista de termos normalizados. Por isso ela é copiada para search_text,
-- e a busca continua igual. Depois desta migração, rode scripts/load-supabase.mjs para gravar o texto original em content.
alter table printassist.chunks add column if not exists search_text text;
update printassist.chunks set search_text = content where search_text is null;
alter table printassist.chunks alter column search_text set not null;
alter table printassist.chunks drop column search;
alter table printassist.chunks add column search tsvector generated always as (to_tsvector('simple', search_text)) stored;
create index if not exists chunks_search on printassist.chunks using gin(search);
