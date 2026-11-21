export type SocialLoginButtonProps = {
  iconUrl: string;
  loginText: string;
  containerVariant: string;
  onLogin: () => void;
};

export const SocialLoginButton = (props: SocialLoginButtonProps) => {
  return (
    <div
      className={`relative box-border caret-transparent outline-[3px] ${props.containerVariant}`}
    >
      <button
        type="button"
        onClick={props.onLogin}
        className="text-zinc-900 text-base font-bold items-center bg-white caret-transparent gap-x-3 flex h-12 leading-6 outline-[3px] gap-y-3 text-center w-full border border-neutral-200 px-4 py-0 rounded-[3.35544e+07px] md:text-sm md:leading-5"
      >
        <span className="text-[lab(7.78201_-0.0000149012_0)] text-base items-center box-border caret-transparent flex h-8 justify-center leading-6 min-h-[auto] min-w-[auto] outline-[3px] w-8 md:text-sm md:leading-5">
          <img
            src={props.iconUrl}
            alt="Icon"
            className="text-base box-border caret-transparent h-[22px] leading-6 outline-[3px] w-[22px] md:text-sm md:leading-5"
          />
        </span>
        <span className="text-base box-border caret-transparent block basis-[0%] grow leading-6 min-h-[auto] min-w-[auto] outline-[3px] md:text-sm md:leading-5">
          {props.loginText}
        </span>
        <span className="text-base box-border caret-transparent block h-8 leading-6 min-h-[auto] min-w-[auto] outline-[3px] w-8 md:text-sm md:leading-5"></span>
      </button>
    </div>
  );
};
