create schema if not exists extensions;
create extension if not exists vector with schema extensions;
create schema if not exists printassist;
revoke all on schema printassist from public;
set search_path = pg_catalog, extensions, public;

create table if not exists printassist.chunks (
  id text primary key,
  model text not null,
  content text not null,
  search_text text not null,
  embedding vector(384) not null,
  search tsvector generated always as (to_tsvector('simple', search_text)) stored
);
alter table printassist.chunks enable row level security;
revoke all on printassist.chunks from public;
create index if not exists chunks_search on printassist.chunks using gin(search);
create index if not exists chunks_model on printassist.chunks(model);
