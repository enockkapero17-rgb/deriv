import { PromotionalCarousel } from "@/sections/PromotionalPanel/components/PromotionalCarousel";

export const PromotionalPanel = () => {
  return (
    <div className="relative bg-neutral-900 box-border caret-transparent hidden h-auto min-h-0 min-w-0 outline-[3px] w-auto overflow-hidden top-auto md:sticky md:block md:h-[1000px] md:min-h-[auto] md:min-w-[auto] md:w-6/12 md:top-0">
      <PromotionalCarousel />
    </div>
  );
};
