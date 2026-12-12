-- Enquiries from the three site forms: contact, partner, sponsor.
create table if not exists enquiries (
  id bigserial primary key,
  form text not null check (form in ('contact', 'partner', 'sponsor')),
  name text not null,
  email text not null,
  message text not null,
  phone text,
  country text,
  organisation text,
  topic text,
  source_path text,
  created_at timestamptz not null default now()
);

create index if not exists enquiries_created_at_idx on enquiries (created_at desc);
create index if not exists enquiries_form_idx on enquiries (form);
