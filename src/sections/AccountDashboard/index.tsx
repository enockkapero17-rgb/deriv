import { useState, type FormEvent } from "react";
import { LogOut, RefreshCw } from "lucide-react";
import type { Account, AccountData, BalanceHistory, Trade } from "@/lib/accountData";
import type { UserIdentity } from "@/lib/userIdentity";

type AccountDashboardProps = {
  identity: UserIdentity;
  accountLoginId: string;
  selectedAccountId: string;
  data: AccountData | null;
  isLoading: boolean;
  errorMessage: string;
  installError: string;
  canInstall: boolean;
  onSignOut: () => Promise<void>;
  onRefresh: () => void;
  onSearchAccount: (loginid: string) => void;
  onSelectAccount: (account: Account) => void;
  onInstallApp: () => void;
};

const formatMoney = (value: number, currency: string) =>
  `${new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)} ${currency}`;

const formatDate = (value: string | null) =>
  value ? new Date(value).toLocaleString() : "—";

const AccountCard = ({
  account,
  isSelected,
  onSelect,
}: {
  account: Account;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <button
    type="button"
    aria-pressed={isSelected}
    onClick={onSelect}
    className={`w-full rounded-2xl border bg-white p-5 text-left shadow-sm transition ${
      isSelected
        ? "border-rose-400 ring-2 ring-rose-100"
        : "border-gray-200 hover:border-gray-300"
    }`}
  >
    <span className="flex items-start justify-between gap-4">
      <span className="flex flex-col">
        <span className="text-sm text-gray-500">{account.type.toUpperCase()} account</span>
        <span className="mt-1 text-lg font-semibold text-gray-900">{account.loginid}</span>
      </span>
      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
        {account.currency}
      </span>
    </span>
    <span className="mt-6 block text-sm text-gray-500">Balance</span>
    <span className="mt-1 block text-2xl font-semibold text-gray-900">
      {formatMoney(account.balance_cents / 100, account.currency)}
    </span>
    <span className="mt-2 block text-xs font-medium text-rose-600">
      {isSelected ? "Selected for wallet" : "Select account"}
    </span>
  </button>
);

const TradeTable = ({
  trades,
  accounts,
}: {
  trades: Trade[];
  accounts: Account[];
}) => {
  const accountById = new Map(accounts.map((account) => [account.id, account]));

  if (trades.length === 0) {
    return <p className="p-5 text-sm text-gray-500">No trades found for these accounts.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
          <tr>
            <th className="px-5 py-3 font-medium">Trade</th>
            <th className="px-5 py-3 font-medium">Account</th>
            <th className="px-5 py-3 font-medium">Result</th>
            <th className="px-5 py-3 font-medium">Stake</th>
            <th className="px-5 py-3 font-medium">Payout</th>
            <th className="px-5 py-3 font-medium">Net profit</th>
            <th className="px-5 py-3 font-medium">Created</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {trades.map((trade) => {
            const currency = accountById.get(trade.account_id)?.currency ?? "";
            return (
              <tr key={trade.id}>
                <td className="px-5 py-3 font-medium text-gray-900">{trade.trade_id}</td>
                <td className="px-5 py-3 text-gray-600">{trade.loginid}</td>
                <td className="px-5 py-3">
                  <span className="capitalize text-gray-700">
                    {trade.status === "open" ? "Open" : trade.result ?? "Closed"}
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-600">{formatMoney(trade.stake, currency)}</td>
                <td className="px-5 py-3 text-gray-600">{formatMoney(trade.payout, currency)}</td>
                <td
                  className={`px-5 py-3 font-medium ${
                    trade.net_profit < 0 ? "text-red-600" : "text-green-700"
                  }`}
                >
                  {formatMoney(trade.net_profit, currency)}
                </td>
                <td className="px-5 py-3 text-gray-600">{formatDate(trade.created_at)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const BalanceHistoryList = ({
  entries,
  accounts,
}: {
  entries: BalanceHistory[];
  accounts: Account[];
}) => {
  const accountById = new Map(accounts.map((account) => [account.id, account]));

  if (entries.length === 0) {
    return <p className="p-5 text-sm text-gray-500">No balance changes found.</p>;
  }

  return (
    <div className="divide-y divide-gray-100">
      {entries.map((entry) => {
        const currency = accountById.get(entry.account_id)?.currency ?? "";
        return (
          <article key={entry.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div>
              <p className="font-medium capitalize text-gray-900">
                {entry.event_type.replace(/_/g, " ")}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {entry.loginid} · {formatDate(entry.created_at)}
              </p>
              {entry.notes && <p className="mt-1 text-sm text-gray-600">{entry.notes}</p>}
            </div>
            <p className="text-sm font-medium text-gray-800">
              {formatMoney(entry.previous_balance, currency)}{" "}
              <span aria-hidden="true">→</span>{" "}
              {formatMoney(entry.new_balance, currency)}
            </p>
          </article>
        );
      })}
    </div>
  );
};

export const AccountDashboard = ({
  identity,
  accountLoginId,
  selectedAccountId,
  data,
  isLoading,
  errorMessage,
  installError,
  canInstall,
  onSignOut,
  onRefresh,
  onSearchAccount,
  onSelectAccount,
  onInstallApp,
}: AccountDashboardProps) => {
  const [searchValue, setSearchValue] = useState(accountLoginId);
  const accounts = data?.accounts ?? [];

  const handleAccountSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const loginid = searchValue.trim().toUpperCase();
    if (loginid) onSearchAccount(loginid);
  };

  const handleShowAllAccounts = () => {
    setSearchValue("");
    onSearchAccount("");
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="text-lg font-bold text-gray-900">Trading accounts</p>
            <p className="text-sm text-gray-700">{identity.name}</p>
            <p className="text-sm text-gray-500">{identity.email}</p>
          </div>
          <nav aria-label="Account pages" className="flex items-center gap-2">
            <a
              href="/homepage/index.html"
              className="rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Home
            </a>
            <a
              href="/portfolio/index.html"
              className="rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Portfolio
            </a>
            <a
              href="/profile/index.html"
              className="rounded-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Profile
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {canInstall && (
              <button
                type="button"
                onClick={onInstallApp}
                className="h-10 rounded-full bg-rose-500 px-4 text-sm font-semibold text-white hover:bg-rose-600"
              >
                Install app
              </button>
            )}
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-300 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-300 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8">
        {installError && (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {installError}
          </p>
        )}
        <form
          onSubmit={handleAccountSearch}
          className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-end"
        >
          <label className="flex-1 text-sm font-medium text-gray-800" htmlFor="account-loginid">
            Account ID
            <input
              id="account-loginid"
              name="loginid"
              type="text"
              autoCapitalize="characters"
              autoComplete="off"
              placeholder="e.g. ROT91160344"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              className="mt-2 h-11 w-full rounded-lg border border-gray-300 bg-white px-3 font-normal uppercase outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
            />
          </label>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={isLoading || !searchValue.trim()}
              className="h-11 rounded-full bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Find account
            </button>
            {accountLoginId && (
              <button
                type="button"
                onClick={handleShowAllAccounts}
                disabled={isLoading}
                className="h-11 rounded-full border border-gray-300 px-5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                Show all
              </button>
            )}
          </div>
        </form>

        {errorMessage && (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </p>
        )}
        {isLoading && (
          <p role="status" className="text-sm text-gray-600">Loading account data…</p>
        )}
        {!isLoading && !errorMessage && data && accounts.length === 0 && (
          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            {accountLoginId
              ? `No linked account matching ${accountLoginId} was found. Check the ID or ask an administrator to link it to your Supabase Auth user.`
              : "No trading accounts are linked to this user yet. Ask an administrator to map your account to your Supabase Auth user."}
          </section>
        )}

        {accounts.length > 0 && (
          <>
            <section>
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Your accounts</h1>
                  <p className="mt-1 text-sm text-gray-500">
                    Balances are loaded from your linked accounts. A searched
                    account refreshes automatically every 30 seconds.
                  </p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {accounts.map((account) => (
                  <AccountCard
                    key={account.id}
                    account={account}
                    isSelected={account.id === selectedAccountId}
                    onSelect={() => onSelectAccount(account)}
                  />
                ))}
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="border-b border-gray-200 px-5 py-4">
                <h2 className="font-semibold text-gray-900">Recent trades</h2>
                <p className="mt-1 text-sm text-gray-500">Latest 50 trades across your accounts</p>
              </div>
              {data && <TradeTable trades={data.trades} accounts={accounts} />}
            </section>

            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="border-b border-gray-200 px-5 py-4">
                <h2 className="font-semibold text-gray-900">Balance history</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Latest 50 balance events across your accounts
                </p>
              </div>
              {data && (
                <BalanceHistoryList
                  entries={data.balanceHistory}
                  accounts={accounts}
                />
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
};
