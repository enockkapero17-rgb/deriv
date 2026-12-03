import { useState } from "react";
import {
  LoginForm,
  type AuthMode,
} from "@/sections/LoginPanel/components/LoginForm";

type LoginContentProps = {
  onAuthenticate: (email: string, password: string, mode: AuthMode) => Promise<void>;
  isLoading: boolean;
  errorMessage: string;
  noticeMessage: string;
  installError: string;
  canInstall: boolean;
  isConfigured: boolean;
  configurationError: string;
  onInstallApp: () => void;
};

export const LoginContent = ({
  onAuthenticate,
  isLoading,
  errorMessage,
  noticeMessage,
  installError,
  canInstall,
  isConfigured,
  configurationError,
  onInstallApp,
}: LoginContentProps) => {
  const [mode, setMode] = useState<AuthMode>("sign-in");

  return (
    <div className="flex grow flex-col pt-8 md:pt-12">
      <h1 className="mb-3 text-2xl font-bold leading-tight text-stone-950 md:text-[28px]">
        {mode === "sign-in" ? "Welcome back" : "Create your account"}
      </h1>
      <p className="mb-8 text-sm leading-6 text-zinc-600">
        Sign in securely to view your trading accounts and activity.
      </p>

      {!isConfigured && (
        <p role="alert" className="mb-5 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {configurationError}
        </p>
      )}
      {canInstall && (
        <button
          type="button"
          onClick={onInstallApp}
          className="mb-5 h-11 rounded-full bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-600"
        >
          Install app
        </button>
      )}
      {installError && (
        <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {installError}
        </p>
      )}
      {errorMessage && (
        <p role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {errorMessage}
        </p>
      )}
      {noticeMessage && (
        <p role="status" className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">
          {noticeMessage}
        </p>
      )}

      <LoginForm
        mode={mode}
        onAuthenticate={onAuthenticate}
        isLoading={isLoading}
        isConfigured={isConfigured}
      />

      <p className="mt-8 text-center text-sm text-zinc-700">
        {mode === "sign-in" ? "Don't have an account yet?" : "Already have an account?"}{" "}
        <button
          type="button"
          onClick={() => setMode(mode === "sign-in" ? "sign-up" : "sign-in")}
          className="font-medium text-stone-950 underline"
        >
          {mode === "sign-in" ? "Sign up" : "Log in"}
        </button>
      </p>
    </div>
  );
};
