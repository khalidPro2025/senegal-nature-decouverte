CREATE TABLE IF NOT EXISTS inquiries (
  id         SERIAL PRIMARY KEY,
  type       TEXT NOT NULL DEFAULT 'contact',
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  circuit    TEXT,
  travelers  INT,
  travel_date DATE,
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscribers (
  id         SERIAL PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
