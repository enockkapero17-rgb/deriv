export const PromotionalCarousel = () => {
  return (
    <div className="relative flex h-full min-h-[1000px] flex-col justify-between overflow-hidden bg-[#111827] px-16 py-12 text-white">
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(244,63,94,0.24)_0%,_rgba(17,24,39,0)_68%)]" />

      <a href="https://deriv.com/" className="relative z-10">
        <img
          src="https://c.animaapp.com/dHXXfIBmjykEpaK5AJ_l6Q/assets/deriv_logo.svg"
          alt="Deriv"
          className="h-6 w-20 brightness-0 invert"
        />
      </a>

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="mb-10 h-64 w-64 rounded-[48px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur">
          <div className="flex h-full items-center justify-center">
            <div className="relative h-36 w-36 rounded-full border border-white/20">
              <div className="absolute inset-4 rounded-full border border-rose-400/40" />
              <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 shadow-[0_0_60px_rgba(244,63,94,0.55)]" />
            </div>
          </div>
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-400">
          Deriv
        </p>
        <h2 className="mt-4 text-4xl font-bold leading-tight">
          Trade anywhere, anytime
        </h2>
      </div>

      <div className="relative z-10 flex justify-center gap-2">
        <span className="h-2 w-8 rounded-full bg-rose-500" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
        <span className="h-2 w-2 rounded-full bg-white/30" />
      </div>
    </div>
  );
};
