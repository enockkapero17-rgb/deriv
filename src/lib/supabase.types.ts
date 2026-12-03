type AccountRow = {
  id: string;
  loginid: string;
  type: "real" | "demo";
  balance_cents: number;
  currency: string;
  user_id: string | null;
  created_at: string | null;
  updated_at: string | null;
};

type TradeRow = {
  id: string;
  account_id: string;
  loginid: string;
  trade_id: string;
  result: "win" | "loss" | null;
  status: "open" | "closed";
  stake: number;
  payout: number;
  net_profit: number;
  balance_before: number;
  balance_after: number;
  model_result: "win" | "loss" | null;
  potential_payout_cents: number | null;
  settlement_at: number | null;
  settled_at: string | null;
  created_at: string | null;
};

type BalanceHistoryRow = {
  id: string;
  account_id: string;
  loginid: string;
  previous_balance: number;
  new_balance: number;
  trade_id: string | null;
  event_type: string;
  notes: string | null;
  created_at: string | null;
};

type Table<Row> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      accounts: Table<AccountRow>;
      trades: Table<TradeRow>;
      balance_history: Table<BalanceHistoryRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
