import { LoginHeader } from "@/sections/LoginPanel/components/LoginHeader";
import { LoginContent } from "@/sections/LoginPanel/components/LoginContent";
import type { AuthMode } from "@/sections/LoginPanel/components/LoginForm";

type LoginPanelProps = {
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

export const LoginPanel = (props: LoginPanelProps) => {
  return (
    <div className="flex w-full flex-col md:w-1/2">
      <div className="flex grow flex-col px-6 pb-8">
        <div className="mx-auto flex w-full max-w-[400px] grow flex-col">
          <LoginHeader />
          <LoginContent {...props} />
        </div>
      </div>
    </div>
  );
};
