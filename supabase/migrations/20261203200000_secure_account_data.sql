alter table public.accounts
  add column user_id uuid references auth.users (id) on delete set null;

create index accounts_user_id_idx on public.accounts (user_id);

alter table public.accounts enable row level security;
alter table public.trades enable row level security;
alter table public.balance_history enable row level security;

revoke all on table public.accounts, public.trades, public.balance_history from anon;
grant select on table public.accounts, public.trades, public.balance_history to authenticated;

create policy "Users can read their own accounts"
  on public.accounts
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can read trades for their own accounts"
  on public.trades
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.accounts
      where accounts.id = trades.account_id
        and accounts.user_id = (select auth.uid())
    )
  );

create policy "Users can read balance history for their own accounts"
  on public.balance_history
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.accounts
      where accounts.id = balance_history.account_id
        and accounts.user_id = (select auth.uid())
    )
  );
