import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { LoginPanel } from "@/sections/LoginPanel";
import { AccountDashboard } from "@/sections/AccountDashboard";
import { PromotionalPanel } from "@/sections/PromotionalPanel";
import { fetchAccountData, type Account, type AccountData } from "@/lib/accountData";
import { supabase, supabaseConfigurationError } from "@/lib/supabase";
import { getUserIdentity } from "@/lib/userIdentity";

const selectedAccountStorageKey = "selectedTradingAccount";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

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
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const selectedAccountIdRef = useRef("");
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installError, setInstallError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [dataError, setDataError] = useState("");
  const lastAccountQuery = useRef<string | null>(null);

  useEffect(() => {
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleAppInstalled = () => setInstallPrompt(null);

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    try {
      const channel = new BroadcastChannel("deriv-account-refresh");
      const handleRefreshRequest = (event: MessageEvent) => {
        if (event.data.type === "REFRESH_REQUESTED") {
          setRefreshKey((key) => key + 1);
        }
      };
      channel.addEventListener("message", handleRefreshRequest);
      return () => {
        channel.removeEventListener("message", handleRefreshRequest);
        channel.close();
      };
    } catch (error) {
      console.error("BroadcastChannel not supported or error:", error);
    }
  }, []);

  useEffect(() => {
    try {
      if (!session) {
        sessionStorage.removeItem("userIdentity");
        sessionStorage.removeItem(selectedAccountStorageKey);
        selectedAccountIdRef.current = "";
        setSelectedAccountId("");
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
      selectedAccountIdRef.current = "";
      setSelectedAccountId("");
      return;
    }

    let active = true;
    const accountQuery = `${session.user.id}:${accountLoginId}`;
    if (lastAccountQuery.current !== accountQuery) {
      setData(null);
      lastAccountQuery.current = accountQuery;
      selectedAccountIdRef.current = "";
      setSelectedAccountId("");
      sessionStorage.removeItem(selectedAccountStorageKey);
    }
    setDataLoading(true);
    setDataError("");

    void fetchAccountData(accountLoginId || undefined)
      .then((accountData) => {
        if (!active) return;

        const selectedAccount = accountLoginId
          ? accountData.accounts[0] ?? null
          : accountData.accounts.find(
              (account) => account.id === selectedAccountIdRef.current,
            ) ?? null;
        if (selectedAccount) {
          sessionStorage.setItem(
            selectedAccountStorageKey,
            JSON.stringify({
              loginid: selectedAccount.loginid,
              balance_cents: selectedAccount.balance_cents,
              currency: selectedAccount.currency,
            }),
          );
        }
        if (!selectedAccount) sessionStorage.removeItem(selectedAccountStorageKey);
        selectedAccountIdRef.current = selectedAccount?.id ?? "";
        setSelectedAccountId(selectedAccountIdRef.current);
        setData(accountData);
      })
      .catch((error: unknown) => {
        if (active) {
          setDataError(getErrorMessage(error, "Unable to load account data."));
        }
      })
      .finally(() => {
        if (active) {
          setDataLoading(false);
          const redirectUrl = sessionStorage.getItem("redirectAfterRefresh");
          if (redirectUrl) {
            sessionStorage.removeItem("redirectAfterRefresh");
            setTimeout(() => {
              window.location.assign(redirectUrl);
            }, 500);
          }
        }
      });

    return () => {
      active = false;
    };
  }, [session, accountLoginId, selectedAccountId, refreshKey]);

  useEffect(() => {
    if (!session || (!accountLoginId && !selectedAccountId)) return;

    const intervalId = window.setInterval(() => {
      setRefreshKey((key) => key + 1);
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, [session, accountLoginId, selectedAccountId, data?.accounts.length]);

  const handleSelectAccount = (account: Account) => {
    try {
      sessionStorage.setItem(
        selectedAccountStorageKey,
        JSON.stringify({
          loginid: account.loginid,
          balance_cents: account.balance_cents,
          currency: account.currency,
        }),
      );
      selectedAccountIdRef.current = account.id;
      setSelectedAccountId(account.id);
      setDataError("");
    } catch (error) {
      setDataError(getErrorMessage(error, "Unable to select this account."));
    }
  };

  const handleInstallApp = async () => {
    if (!installPrompt) return;

    try {
      await installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
      setInstallError("");
    } catch (error) {
      setInstallError(
        getErrorMessage(error, "Unable to start app installation."),
      );
    }
  };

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
            installError={installError}
            canInstall={Boolean(installPrompt)}
            isConfigured={Boolean(supabase)}
            configurationError={supabaseConfigurationError}
            onInstallApp={() => void handleInstallApp()}
          />
        </main>
      </div>
    );
  }

  return (
    <AccountDashboard
      identity={getUserIdentity(session.user)}
      accountLoginId={accountLoginId}
      selectedAccountId={selectedAccountId}
      data={data}
      isLoading={dataLoading}
      errorMessage={dataError || authError}
      installError={installError}
      canInstall={Boolean(installPrompt)}
      onSignOut={handleSignOut}
      onRefresh={() => setRefreshKey((key) => key + 1)}
      onSearchAccount={(loginid) => setAccountLoginId(loginid)}
      onSelectAccount={handleSelectAccount}
      onInstallApp={() => void handleInstallApp()}
    />
  );
};
