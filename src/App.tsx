import { useState } from "react";
import { PromotionalPanel } from "@/sections/PromotionalPanel";
import { LoginPanel } from "@/sections/LoginPanel";

export const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem("isLoggedIn") === "true",
  );

  const handleLogin = () => {
    sessionStorage.setItem("isLoggedIn", "true");
    setIsLoggedIn(true);
  };

  if (isLoggedIn) {
    return (
      <iframe
        title="Homepage"
        src="/homepage/index.html"
        className="fixed inset-0 h-screen w-screen border-0"
      />
    );
  }

  return (
    <div className="text-gray-900 text-base not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent block tracking-[normal] leading-6 list-outside list-disc outline-[3px] overflow-x-hidden overflow-y-auto pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-inter">
      <div className="box-border caret-transparent hidden outline-[3px]"></div>
      <div className="fixed box-border caret-transparent outline-[3px] pointer-events-none z-[99999] top-5 bottom-4 inset-x-4"></div>
      <main className="box-border caret-transparent flex min-h-0 outline-[3px] md:min-h-[1000px]">
        <PromotionalPanel />
        <LoginPanel onLogin={handleLogin} />
      </main>
      <div className="absolute box-border caret-transparent block outline-[3px]"></div>
    </div>
  );
};
