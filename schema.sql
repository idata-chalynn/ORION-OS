create extension if not exists "pgcrypto";

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  module text not null,
  status text not null default 'draft',
  progress integer not null default 0 check (progress between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists digital_humans (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  role text not null,
  identity_version text not null,
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists product_passports (
  id uuid primary key default gen_random_uuid(),
  sku text unique not null,
  name text not null,
  category text not null,
  style_tags text[] not null default '{}',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists content_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  platform text not null,
  stage text not null default 'draft',
  owner text,
  project_id uuid references projects(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists knowledge_documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  domain text not null,
  version text not null default '1.0',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);
