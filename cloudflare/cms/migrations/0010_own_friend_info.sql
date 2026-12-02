-- Update the four requested public exchange fields; preserve all other form settings.
INSERT INTO friend_form_settings(singleton,value_json,updated) VALUES(1,'{"siteName":"Eason","siteUrl":"https://eason-blog-web-live.eason456h.workers.dev/","siteDescription":"嗎的交大我記住你了操，不讓我讀12年陽明","siteImage":"https://eason-blog-web-live.eason456h.workers.dev/image/img202311202145460031.jpg"}',strftime('%Y-%m-%dT%H:%M:%fZ','now'))
ON CONFLICT(singleton) DO UPDATE SET value_json=json_patch(friend_form_settings.value_json,excluded.value_json),updated=excluded.updated;
