# Supabase data setup

The app uses Supabase Auth for email/password sign-in and reads account, trade,
and balance-history data with the signed-in user's access token. Row-level
security keeps each user limited to their own linked accounts.

## Configure

1. Apply `supabase/migrations/20261203200000_secure_account_data.sql` to the
   existing database. This adds `accounts.user_id`, enables row-level security,
   and grants authenticated users read-only access to their own data.
2. Enable email/password authentication in the Supabase project's Auth settings.
3. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_PUBLISHABLE_KEY` from the project's API settings. A legacy
   anon JWT is also accepted. Secret and service-role keys are rejected by the
   Vite config and must never be placed in a `VITE_` variable.
4. Create or invite a Supabase Auth user. Associate each account with that
   user's UUID in the Supabase SQL editor:

   ```sql
   update public.accounts
   set user_id = 'AUTH_USER_UUID'
   where loginid = 'ACCOUNT_LOGIN_ID';
   ```

5. Start the app with `npm run dev`.

The migration intentionally adds no client-side write policies. Account and
trade mutations must go through a trusted server process. If the project already
has RLS policies on these tables, review and remove any permissive policies that
would grant broader access; PostgreSQL combines permissive policies with OR.

The dashboard loads all linked accounts and the latest 50 trades and 50 balance
history records. The Account ID field searches `accounts.loginid` (for example,
`ROT91160344`). Once matched, trades and balance history are fetched through the
account's `id` foreign key. Row-level security still requires the matched
account's `user_id` to belong to the signed-in user. The dashboard reads
`accounts.balance_cents` in cents and numeric trade/history amounts in their
stored currency units. While a specific account ID is searched, its data is
refreshed every 30 seconds; the Refresh button also reloads it immediately. Keep
`accounts.balance_cents` updated whenever the account's current balance changes.
Select an account card to choose which balance appears in the static Portfolio
and homepage wallet displays for the current browser session. The selected
account remains selected during refreshes.

## Install on a phone

Deploy the site to HTTPS, then open it in your phone's browser. On supported
Android browsers, use **Install app** in the account dashboard or the browser's
install option. On iPhone/iPad, open the Share menu in Safari and choose
**Add to Home Screen**. The app shell can load offline after it has been opened
online, but Supabase sign-in and account data still require an internet connection.

The name shown in the dashboard and static account pages comes from the signed-in
Supabase user's `user_metadata.full_name` or `user_metadata.name`. If neither is
present, the email prefix is shown as the name; the email itself comes from the
authenticated user's email address.
