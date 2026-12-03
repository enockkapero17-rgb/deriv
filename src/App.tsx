import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { LoginPanel } from "@/sections/LoginPanel";
import { AccountDashboard } from "@/sections/AccountDashboard";
import { PromotionalPanel } from "@/sections/PromotionalPanel";
import { fetchAccountData, type AccountData } from "@/lib/accountData";
import { supabase, supabaseConfigurationError } from "@/lib/supabase";
import { getUserIdentity } from "@/lib/userIdentity";

const selectedAccountStorageKey = "selectedTradingAccount";

const getErrorMessage = (error: unknown, fallback: string) => {
  if (error instanceof Error) return error.message;
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return fallback;
};

export const App = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [data, setData] = useState<AccountData | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [accountLoginId, setAccountLoginId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [dataError, setDataError] = useState("");
  const lastAccountQuery = useRef<string | null>(null);

  useEffect(() => {
    try {
      if (!session) {
        sessionStorage.removeItem("userIdentity");
        sessionStorage.removeItem(selectedAccountStorageKey);
        return;
      }

      sessionStorage.setItem(
        "userIdentity",
        JSON.stringify(getUserIdentity(session.user)),
      );
    } catch (error) {
      setAuthError(
        getErrorMessage(error, "Unable to share your profile with account pages."),
      );
    }
  }, [session]);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let active = true;
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        if (active) setSession(currentSession);
      },
    );

    void supabase.auth
      .getSession()
      .then(({ data: sessionData, error }) => {
        if (!active) return;
        if (error) setAuthError(error.message);
        setSession(sessionData.session);
      })
      .catch((error: unknown) => {
        if (active) {
          setAuthError(
            error instanceof Error ? error.message : "Unable to restore your session.",
          );
        }
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session || !supabase) {
      setData(null);
      setDataLoading(false);
      setDataError("");
      lastAccountQuery.current = null;
      return;
    }

    let active = true;
    const accountQuery = `${session.user.id}:${accountLoginId}`;
    if (lastAccountQuery.current !== accountQuery) {
      setData(null);
      lastAccountQuery.current = accountQuery;
      sessionStorage.removeItem(selectedAccountStorageKey);
    }
    setDataLoading(true);
    setDataError("");

    void fetchAccountData(accountLoginId || undefined)
      .then((accountData) => {
        if (!active) return;
        setData(accountData);

        const selectedAccount = accountLoginId ? accountData.accounts[0] : null;
        if (selectedAccount) {
          sessionStorage.setItem(
            selectedAccountStorageKey,
            JSON.stringify({
              loginid: selectedAccount.loginid,
              balance_cents: selectedAccount.balance_cents,
              currency: selectedAccount.currency,
            }),
          );
        } else {
          sessionStorage.removeItem(selectedAccountStorageKey);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setDataError(getErrorMessage(error, "Unable to load account data."));
        }
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session, accountLoginId, refreshKey]);

  useEffect(() => {
    if (!session || !accountLoginId) return;

    const intervalId = window.setInterval(() => {
      setRefreshKey((key) => key + 1);
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, [session, accountLoginId]);

  const handleAuthenticate = async (
    email: string,
    password: string,
    mode: "sign-in" | "sign-up",
  ) => {
    setAuthError("");
    setAuthNotice("");
    setAuthSubmitting(true);

    try {
      if (!supabase) {
        setAuthError(supabaseConfigurationError);
        return;
      }

      const result =
        mode === "sign-in"
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({ email, password });

      if (result.error) {
        setAuthError(result.error.message);
        return;
      }

      if (mode === "sign-up" && !result.data.session) {
        setAuthNotice("Check your email to confirm your account, then log in.");
      }
    } catch (error) {
      setAuthError(getErrorMessage(error, "Unable to complete authentication."));
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError("");
    if (!supabase) return;

    try {
      const { error } = await supabase.auth.signOut();
      if (error) setAuthError(error.message);
    } catch (error) {
      setAuthError(getErrorMessage(error, "Unable to sign out."));
    }
  };

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-gray-700">
        Loading your session…
      </main>
    );
  }

  if (!session) {
    return (
      <div className="text-gray-900">
        <main className="flex min-h-screen md:min-h-[1000px]">
          <PromotionalPanel />
          <LoginPanel
            onAuthenticate={handleAuthenticate}
            isLoading={authSubmitting}
            errorMessage={authError}
            noticeMessage={authNotice}
            isConfigured={Boolean(supabase)}
            configurationError={supabaseConfigurationError}
          />
        </main>
      </div>
    );
  }

  return (
    <AccountDashboard
      identity={getUserIdentity(session.user)}
      accountLoginId={accountLoginId}
      data={data}
      isLoading={dataLoading}
      errorMessage={dataError || authError}
      onSignOut={handleSignOut}
      onRefresh={() => setRefreshKey((key) => key + 1)}
      onSearchAccount={(loginid) => setAccountLoginId(loginid)}
    />
  );
};
