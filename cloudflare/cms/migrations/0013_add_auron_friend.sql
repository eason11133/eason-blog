-- Append Auron without replacing existing friend links.
INSERT OR IGNORE INTO friend_sites(singleton,links_json,updated)
VALUES(1,'[]',strftime('%Y-%m-%dT%H:%M:%fZ','now'));

UPDATE friend_sites
SET links_json=json_insert(links_json,'$[#]',json_object(
  'name','Auron',
  'url','https://4ur0n.github.io',
  'description','一個啥都不會的廢物哥布林',
  'avatar','https://4ur0n.github.io/avatar/avatar.webp'
)),updated=strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE singleton=1
  AND json_array_length(links_json)<60
  AND NOT EXISTS (
    SELECT 1 FROM json_each(links_json)
    WHERE rtrim(json_extract(value,'$.url'),'/')='https://4ur0n.github.io'
  );
