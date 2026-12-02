-- Append the requested friend without replacing existing links.
INSERT OR IGNORE INTO friend_sites(singleton,links_json,updated)
VALUES(1,'[]',strftime('%Y-%m-%dT%H:%M:%fZ','now'));

UPDATE friend_sites
SET links_json=json_insert(links_json,'$[#]',json_object(
  'name','twcat0503',
  'url','https://twcat0503.org/',
  'description','一隻菜菜喵',
  'avatar','https://twcat0503.org/icon.jpg'
)),updated=strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE singleton=1
  AND json_array_length(links_json)<60
  AND NOT EXISTS (
    SELECT 1 FROM json_each(links_json)
    WHERE rtrim(json_extract(value,'$.url'),'/')='https://twcat0503.org'
  );
