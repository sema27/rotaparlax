import React from "react";

interface BrandMarkProps {
  size?: "sm" | "md";
}

export default function BrandMark({ size = "md" }: BrandMarkProps) {
  const wrapperSize = size === "sm" ? "w-10 h-10" : "w-12 h-12";

  return (
    <div
      className={`${wrapperSize} rounded-full overflow-hidden border border-stone-300 shadow-sm bg-white flex items-center justify-center`}
      aria-label="Rota Parlax World Turizm logosu"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full" role="img" aria-hidden="true">
        <rect width="120" height="120" fill="#ffffff" />
        <circle cx="60" cy="60" r="42" fill="none" stroke="#18181b" strokeWidth="6" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="#18181b" strokeWidth="5" />
        <path d="M60 8l6 46h-12l6-46Z" fill="#18181b" />
        <path d="M60 112l-6-46h12l-6 46Z" fill="#18181b" />
        <path d="M8 60l46-6v12L8 60Z" fill="#18181b" />
        <path d="M112 60l-46 6V54l46 6Z" fill="#18181b" />
        <path
          d="M41 74c10 3 24 1 33-6 8-6 15-14 21-25 2-4 8-2 8 2 0 3-1 6-3 8-8 12-18 22-30 29-12 7-28 9-41 5-3-1-4-5-1-7 3-2 8-2 13-6Z"
          fill="#2ea8c7"
        />
        <path
          d="M84 55l11 10 15-1-7 14 8 14-15-2-11 10 1-15-14-7 14-7 1-16Z"
          fill="#2ea8c7"
        />
        <path d="M42 60c0-9 7-16 18-16" fill="none" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
        <path d="M78 60c0 9-7 16-18 16" fill="none" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}
