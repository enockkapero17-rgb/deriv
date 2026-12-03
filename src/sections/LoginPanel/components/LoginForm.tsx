import { useState, type FormEvent } from "react";

export type AuthMode = "sign-in" | "sign-up";

type LoginFormProps = {
  mode: AuthMode;
  isLoading: boolean;
  isConfigured: boolean;
  onAuthenticate: (email: string, password: string, mode: AuthMode) => Promise<void>;
};

export const LoginForm = ({
  mode,
  isLoading,
  isConfigured,
  onAuthenticate,
}: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onAuthenticate(email.trim(), password, mode);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="block text-sm font-medium text-gray-800">
        Email
        <input
          required
          autoComplete="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-white px-4 font-normal outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
        />
      </label>
      <label className="block text-sm font-medium text-gray-800">
        Password
        <input
          required
          minLength={6}
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-gray-300 bg-white px-4 font-normal outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-100"
        />
      </label>
      <button
        type="submit"
        disabled={isLoading || !isConfigured}
        className="flex h-12 w-full items-center justify-center rounded-full bg-rose-500 px-5 font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading
          ? "Please wait…"
          : mode === "sign-in"
            ? "Log in"
            : "Create account"}
      </button>
    </form>
  );
};
