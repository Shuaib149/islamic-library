PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS comments (
 id TEXT PRIMARY KEY,
 thread_id TEXT NOT NULL,
 parent_id TEXT REFERENCES comments(id),
 name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 60),
 email TEXT NOT NULL,
 body TEXT NOT NULL CHECK(length(body) <= 3000),
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','deleted')),
 role TEXT NOT NULL DEFAULT 'visitor' CHECK(role IN ('visitor','moderator')),
 created_at INTEGER NOT NULL,
 updated_at INTEGER NOT NULL,
 moderated_at INTEGER,
 moderator TEXT
);
CREATE INDEX IF NOT EXISTS comments_public ON comments(thread_id,status,parent_id,created_at,id);
CREATE INDEX IF NOT EXISTS comments_queue ON comments(status,created_at,id);
CREATE TABLE IF NOT EXISTS reports (
 id TEXT PRIMARY KEY,
 comment_id TEXT NOT NULL REFERENCES comments(id),
 reason TEXT NOT NULL CHECK(length(reason) BETWEEN 1 AND 1000),
 reporter_key TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','resolved')),
 created_at INTEGER NOT NULL,
 UNIQUE(comment_id,reporter_key)
);
CREATE INDEX IF NOT EXISTS reports_queue ON reports(status,created_at);
CREATE TABLE IF NOT EXISTS rate_limits (key TEXT PRIMARY KEY,window INTEGER NOT NULL,hits INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS moderation_log (
 id TEXT PRIMARY KEY, comment_id TEXT NOT NULL REFERENCES comments(id), action TEXT NOT NULL,
 actor TEXT NOT NULL, created_at INTEGER NOT NULL
);
