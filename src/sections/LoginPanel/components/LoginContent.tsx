import { SocialLoginButton } from "@/sections/LoginPanel/components/SocialLoginButton";
import { LoginForm } from "@/sections/LoginPanel/components/LoginForm";

export const LoginContent = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="box-border caret-transparent flex basis-auto flex-col grow-0 min-h-[auto] min-w-[auto] outline-[3px] pt-2 md:basis-[0%] md:grow md:pt-6">
      <h1 className="text-stone-950 text-2xl font-bold box-border caret-transparent leading-[30px] min-h-[auto] min-w-[auto] outline-[3px] mb-8 md:text-[28px] md:leading-[35px]">
        {"Welcome back"}
      </h1>
      <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] mb-6">
        <div className="box-border caret-transparent outline-[3px]">
          <SocialLoginButton
            iconUrl="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/icon-2.svg"
            loginText="Log in with Google"
            containerVariant="mb-3"
            onLogin={onLogin}
          />
          <SocialLoginButton
            iconUrl="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/icon-3.svg"
            loginText="Log in with Facebook"
            containerVariant="mb-3"
            onLogin={onLogin}
          />
          <SocialLoginButton
            iconUrl="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/icon-4.svg"
            loginText="Log in with Apple"
            containerVariant=""
            onLogin={onLogin}
          />
        </div>
      </div>
      <div className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] mb-6">
        <div className="items-center box-border caret-transparent gap-x-3 flex outline-[3px] gap-y-3">
          <div className="bg-neutral-200 box-border caret-transparent basis-[0%] grow h-px min-h-[auto] min-w-[auto] outline-[3px]"></div>
          <span className="text-zinc-600 text-sm box-border caret-transparent block leading-5 min-h-[auto] min-w-[auto] outline-[3px] text-nowrap">
            {"or"}
          </span>
          <div className="bg-neutral-200 box-border caret-transparent basis-[0%] grow h-px min-h-[auto] min-w-[auto] outline-[3px]"></div>
        </div>
      </div>
      <LoginForm onLogin={onLogin} />
      <p className="text-zinc-800 text-sm box-border caret-transparent leading-5 min-h-[auto] min-w-[auto] outline-[3px] text-center mt-8">
        {"Don't have an account yet?"}
        <a
          href="/dashboard/signup?return_to=%2Fportfolio"
          className="text-stone-950 font-medium box-border caret-transparent outline-[3px] underline"
        >
          {"Sign up"}
          <span className="box-border caret-transparent inline-block h-3 outline-[3px] w-3 ml-1"></span>
        </a>
      </p>
    </div>
  );
};
