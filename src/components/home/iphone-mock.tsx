import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  size?: "md" | "lg";
  align?: "start" | "center" | "end";
};

export function IPhoneMock({ children, className = "", size = "lg", align = "center" }: Props) {
  const shell =
    size === "lg"
      ? "max-w-[17rem] sm:max-w-[19rem] lg:max-w-[20.5rem]"
      : "max-w-[14rem] sm:max-w-[16rem]";

  const alignment =
    align === "end"
      ? "justify-center lg:justify-end"
      : align === "start"
        ? "justify-start"
        : "justify-center";

  return (
    <div className={`flex w-full ${alignment} ${className}`}>
      <div className={`relative w-full ${shell}`}>
        <div className="relative rounded-[2rem] border border-(--border-strong) bg-[#050705] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:rounded-[2.25rem] sm:p-2.5">
          <div
            className="absolute left-1/2 top-2.5 z-10 h-1 w-16 -translate-x-1/2 rounded-full bg-(--border-strong)"
            aria-hidden
          />
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.5rem] bg-[#0a0e09] sm:rounded-[1.65rem]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
