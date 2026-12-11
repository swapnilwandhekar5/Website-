import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showMark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = "light",
  showMark = true,
}) => {
  const textColor = variant === "light" ? "text-[#FAF9F5]" : "text-[#041F15]";

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {showMark && (
        <svg
          width="32"
          height="32"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <defs>
            <linearGradient id="ntGoldCrest" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#B47B08" />
            </linearGradient>
            <linearGradient id="ntEmeraldLeaf" x1="8" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#044E34" />
            </linearGradient>
          </defs>
          <rect
            x="1.5"
            y="1.5"
            width="33"
            height="33"
            rx="9"
            fill={variant === "light" ? "#073323" : "#041F15"}
            stroke="url(#ntGoldCrest)"
            strokeWidth="1.5"
          />
          {/* Sun / Fruit Orb */}
          <circle cx="18" cy="20" r="7.2" fill="url(#ntGoldCrest)" />
          {/* Botanical Leaf */}
          <path
            d="M18 13C18 9.2 21.4 6.6 26.2 7.2C25.9 11.4 22.8 13.7 18 13Z"
            fill="url(#ntEmeraldLeaf)"
          />
          {/* Stem */}
          <path
            d="M18 14.2C18 11.2 17.3 9.2 15.8 7.8"
            stroke="#FDE047"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Specular highlight */}
          <ellipse
            cx="15.5"
            cy="17.5"
            rx="1.9"
            ry="1.2"
            transform="rotate(-28 15.5 17.5)"
            fill="#FEF9C3"
            fillOpacity="0.7"
          />
        </svg>
      )}
      <span
        className={`font-display text-lg md:text-xl font-bold tracking-tight ${textColor} whitespace-nowrap shrink-0`}
      >
        NATHSEVA TRADERS
      </span>
    </span>
  );
};
