-- Convert only the previous defaults, preserving any custom external URL or other settings.
UPDATE friend_form_settings
SET value_json=json_set(value_json,'$.siteImage','/image/img202311202145460031.jpg'),updated=strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE singleton=1 AND json_extract(value_json,'$.siteImage')='https://eason-blog-web-live.eason456h.workers.dev/image/img202311202145460031.jpg';
UPDATE friend_form_settings
SET value_json=json_set(value_json,'$.siteUrl',''),updated=strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE singleton=1 AND json_extract(value_json,'$.siteUrl') IN ('https://eason-blog-web-live.eason456h.workers.dev','https://eason-blog-web-live.eason456h.workers.dev/');
