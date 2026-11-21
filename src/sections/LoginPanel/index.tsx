import { LoginHeader } from "@/sections/LoginPanel/components/LoginHeader";
import { LoginContent } from "@/sections/LoginPanel/components/LoginContent";

export const LoginPanel = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] outline-[3px] w-full md:min-h-[1000px] md:w-6/12">
      <div className="box-border caret-transparent flex basis-auto flex-col grow-0 min-h-[auto] min-w-[auto] outline-[3px] pb-6 px-6 md:basis-[0%] md:grow md:pb-8">
        <div className="box-border caret-transparent flex basis-auto flex-col grow-0 max-w-[400px] min-h-[auto] min-w-[auto] outline-[3px] w-full mx-auto md:basis-[0%] md:grow">
          <LoginHeader />
          <LoginContent onLogin={onLogin} />
        </div>
      </div>
    </div>
  );
};
