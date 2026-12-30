-- Mishpacha Stone 2A. Apply only to a dedicated private D1 database.
CREATE TABLE IF NOT EXISTS membership_requests (
 id TEXT PRIMARY KEY NOT NULL,
 display_name TEXT NOT NULL CHECK(length(display_name) BETWEEN 1 AND 60),
 email TEXT NOT NULL CHECK(length(email) BETWEEN 3 AND 160),
 introduction TEXT NOT NULL CHECK(length(introduction) BETWEEN 1 AND 500),
 project_url TEXT NOT NULL DEFAULT '' CHECK(length(project_url)<=250),
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','declined')),
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 reviewed_at TEXT,
 CHECK((status='pending' AND reviewed_at IS NULL) OR (status!='pending' AND reviewed_at IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS membership_status_created ON membership_requests(status,created_at);
