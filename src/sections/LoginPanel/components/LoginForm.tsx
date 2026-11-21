export const LoginForm = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <form
      className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]"
      onSubmit={(event) => {
        event.preventDefault();
        onLogin();
      }}
    >
      <div className="box-border caret-transparent outline-[3px] mb-6">
        <div className="box-border caret-transparent outline-[3px]">
          <div className="box-border caret-transparent outline-[3px] w-full">
            <div className="box-border caret-transparent hidden outline-[3px]">
              <div className="box-border caret-transparent outline-[3px] w-full">
                <button
                  type="button"
                  aria-label="Country/region"
                  className="text-stone-950 text-sm items-center bg-transparent caret-transparent flex h-12 justify-between leading-5 min-h-12 outline-[3px] text-center w-full px-3 py-0"
                >
                  <span className="items-center box-border caret-transparent gap-x-2 flex outline-[3px] gap-y-2 text-ellipsis text-nowrap overflow-hidden">
                    {"+1"}
                  </span>
                  <img
                    src="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/icon-5.svg"
                    alt="Icon"
                    className="text-neutral-500 box-border caret-transparent shrink-0 h-4 outline-[3px] w-4"
                  />
                </button>
              </div>
            </div>
            <div className="relative box-border caret-transparent outline-[3px] w-full">
              <div className="box-border caret-transparent outline-[3px] w-full">
                <div className="relative items-center bg-white box-border caret-transparent gap-x-2 flex h-[60px] outline-[3px] gap-y-2 border border-gray-900/20 px-4 py-2 rounded-xl border-solid">
                  <div className="relative box-border caret-transparent gap-x-0 flex basis-[0%] flex-col grow justify-center min-h-[auto] outline-[3px] gap-y-0">
                    <label className="absolute text-gray-900/50 box-border caret-transparent block leading-[19.2px] outline-[3px] pointer-events-none origin-[0px_50%] left-0 top-2/4 font-inter">
                      {"Email or phone number"}
                    </label>
                    <input
                      aria-label="Email or phone number"
                      type="email"
                      defaultValue=""
                      name="username"
                      className="bg-transparent box-border caret-transparent block leading-5 min-h-[auto] min-w-[auto] outline-[3px] w-full p-0 font-inter"
                    />
                  </div>
                </div>
                <div className="box-border caret-transparent gap-x-2 flex min-h-[18px] outline-[3px] gap-y-2 w-full mt-0.5 px-4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent outline-[3px]">
        <button
          type="submit"
          className="appearance-none text-white text-base font-bold items-center bg-rose-500 caret-transparent gap-x-2 inline-flex h-12 justify-center leading-6 min-w-24 outline-[3px] gap-y-2 text-center w-full overflow-hidden px-5 py-0 rounded-[999px] font-inter md:text-sm md:font-semibold md:leading-5 hover:bg-rose-600"
        >
          <span className="text-base font-bold box-border caret-transparent block shrink-0 leading-6 min-h-[auto] min-w-[auto] outline-[3px] md:text-sm md:font-semibold md:leading-5">
            {"Log in"}
          </span>
        </button>
      </div>
    </form>
  );
};
