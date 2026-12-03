import { supabase } from "./supabase";
import type { Database } from "./supabase.types";

export type Account = Pick<
  Database["public"]["Tables"]["accounts"]["Row"],
  "id" | "loginid" | "type" | "balance_cents" | "currency" | "created_at"
>;
export type Trade = Pick<
  Database["public"]["Tables"]["trades"]["Row"],
  | "id"
  | "account_id"
  | "loginid"
  | "trade_id"
  | "result"
  | "status"
  | "stake"
  | "payout"
  | "net_profit"
  | "created_at"
>;
export type BalanceHistory = Pick<
  Database["public"]["Tables"]["balance_history"]["Row"],
  | "id"
  | "account_id"
  | "loginid"
  | "previous_balance"
  | "new_balance"
  | "event_type"
  | "notes"
  | "created_at"
>;

export type AccountData = {
  accounts: Account[];
  trades: Trade[];
  balanceHistory: BalanceHistory[];
};

export const fetchAccountData = async (
  userId: string,
  loginid?: string,
): Promise<AccountData> => {
  if (!supabase) {
    throw new Error("Supabase is not configured.");
  }

  const accountQuery = supabase
    .from("accounts")
    .select("id,loginid,type,balance_cents,currency,created_at")
    .eq("user_id", userId);
  const scopedAccountQuery = loginid
    ? accountQuery.eq("loginid", loginid.trim().toUpperCase())
    : accountQuery;
  const { data: accounts, error: accountError } = await scopedAccountQuery.order(
    "created_at",
    { ascending: false },
  );

  if (accountError) throw accountError;

  if (accounts.length === 0) {
    return { accounts, trades: [], balanceHistory: [] };
  }

  const accountIds = accounts.map((account) => account.id);
  const [tradesResult, balanceHistoryResult] = await Promise.all([
    supabase
      .from("trades")
      .select("id,account_id,loginid,trade_id,result,status,stake,payout,net_profit,created_at")
      .in("account_id", accountIds)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase
      .from("balance_history")
      .select(
        "id,account_id,loginid,previous_balance,new_balance,event_type,notes,created_at",
      )
      .in("account_id", accountIds)
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  if (tradesResult.error) throw tradesResult.error;
  if (balanceHistoryResult.error) throw balanceHistoryResult.error;

  return {
    accounts,
    trades: tradesResult.data,
    balanceHistory: balanceHistoryResult.data,
  };
};
