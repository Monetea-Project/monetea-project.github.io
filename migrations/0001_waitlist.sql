CREATE TABLE waitlist (
  email TEXT PRIMARY KEY,
  tanggal TEXT NOT NULL DEFAULT (date('now'))
);
