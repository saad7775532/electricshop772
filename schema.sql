create table products(id bigint generated always as identity primary key,code text unique not null,name text not null,category text not null,price numeric not null check(price>=0),stock int not null default 0 check(stock>=0),description text default '',specs text default '',image text default '',featured bool default false,is_new bool default false,bestseller bool default false);
create table admins(user_id uuid primary key references auth.users);
alter table products enable row level security;
alter table admins enable row level security;
create policy "see own admin row" on admins for select using(user_id=auth.uid());
create policy "public read" on products for select using(true);
create policy "admin write" on products for all using(exists(select 1 from admins where user_id=auth.uid())) with check(exists(select 1 from admins where user_id=auth.uid()));
insert into storage.buckets(id,name,public) values('products','products',true);
create policy "admin upload" on storage.objects for insert with check(bucket_id='products' and exists(select 1 from public.admins where user_id=auth.uid()));
