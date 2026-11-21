export const LoginHeader = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-3 flex justify-between min-h-[auto] min-w-[auto] outline-[3px] gap-y-3 pt-6 pb-2 md:pt-14 md:pb-3">
      <div className="items-center box-border caret-transparent gap-x-3 flex basis-[0%] grow min-h-[auto] outline-[3px] gap-y-3">
        <div className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px] md:hidden md:min-h-0 md:min-w-0">
          <a
            href="https://deriv.com/"
            className="box-border caret-transparent outline-[3px]"
          >
            <img
              alt="Deriv"
              src="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/deriv_logo.svg"
              className="text-transparent aspect-[auto_80_/_24] box-border max-w-full outline-[3px] w-20"
            />
          </a>
        </div>
      </div>
      <div className="items-center box-border caret-transparent gap-x-3 flex shrink-0 min-h-[auto] min-w-[auto] outline-[3px] gap-y-3">
        <button
          type="button"
          aria-label="Language"
          className="text-zinc-900 text-sm items-center bg-transparent caret-transparent gap-x-1.5 flex leading-5 min-h-[auto] min-w-[auto] outline-[3px] gap-y-1.5 text-center border border-neutral-200 px-3 py-1.5 rounded-[3.35544e+07px]"
        >
          <img
            src="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/icon-1.svg"
            alt="Icon"
            className="box-border caret-transparent h-4 outline-[3px] w-4"
          />
          <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] outline-[3px]">
            {"EN"}
          </span>
        </button>
        <div className="relative box-border caret-transparent flex min-h-[auto] min-w-[auto] outline-[3px]">
          <button
            type="button"
            aria-label="Live chat"
            className="items-center bg-transparent caret-transparent flex shrink-0 h-8 justify-center min-h-[auto] min-w-[auto] outline-[3px] text-center w-8 p-0 rounded-[3.35544e+07px]"
          >
            <img
              alt=""
              src="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/livechat_button.svg"
              className="text-transparent aspect-[auto_32_/_32] box-border h-8 max-w-full min-h-[auto] min-w-[auto] object-contain outline-[3px] pointer-events-none w-8"
            />
          </button>
        </div>
      </div>
    </div>
  );
};
