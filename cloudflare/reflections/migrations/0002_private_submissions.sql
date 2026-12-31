-- A separate inbox: there is deliberately no public/approved state.
CREATE TABLE IF NOT EXISTS private_submissions (
 id TEXT PRIMARY KEY,
 kind TEXT NOT NULL CHECK(kind IN ('feedback','correction','contact')),
 category TEXT NOT NULL DEFAULT '',
 page TEXT NOT NULL,
 reference TEXT NOT NULL DEFAULT '',
 name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 60),
 email TEXT NOT NULL,
 body TEXT NOT NULL CHECK(length(body)<=5000),
 status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','in_review','resolved','dismissed','deleted')),
 notes TEXT NOT NULL DEFAULT '',
 created_at INTEGER NOT NULL,
 updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS private_inbox_queue ON private_submissions(status,created_at,id);
CREATE TABLE IF NOT EXISTS private_submission_log (
 id TEXT PRIMARY KEY, submission_id TEXT NOT NULL, action TEXT NOT NULL,
 actor TEXT NOT NULL, created_at INTEGER NOT NULL
);
