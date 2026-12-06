with eligible as (
  select id, search, greatest(0, 1 - (embedding operator(extensions.<=>) $1::extensions.vector)) as similarity
  from printassist.chunks where model = $3 and id = any($4::text[])
), scores as (
  select id, similarity,
    (select count(*) from unnest($2::text[]) as terms(term)
      where search @@ plainto_tsquery('simple', term)) as matches
  from eligible
)
select id, similarity::float8 as similarity, matches::int as matches
from scores
where matches > 0 or similarity >= $5
order by (similarity * 0.65 + 0.35 * matches / greatest(cardinality($2), 1)) desc, id
limit 5
