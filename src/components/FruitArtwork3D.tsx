import React, { useId } from "react";
import type { FruitArtKey } from "../data/fruits";

interface FruitArtwork3DProps {
  artKey: FruitArtKey;
  className?: string;
}

/**
 * Studio-lit, 3D-shaded realistic botanical fruit illustrations.
 * Every SVG uses multi-stop radial/linear gradients, specular reflections,
 * surface grain/highlights, and ambient cast shadows — zero emojis.
 */
export const FruitArtwork3D: React.FC<FruitArtwork3DProps> = ({
  artKey,
  className = "w-full h-full",
}) => {
  const uid = useId().replace(/:/g, "");

  const renderShadow = (cx = 100, cy = 166, rx = 48, ry = 10) => (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill={`url(#${uid}-shadow)`}
    />
  );

  const renderFruit = () => {
    switch (artKey) {
      case "alphonso-mango":
      case "kesar-mango": {
        const isKesar = artKey === "kesar-mango";
        return (
          <g>
            {renderShadow(102, 165, 48, 10)}
            {/* Leaf */}
            <path
              d="M112 46 C138 30, 166 42, 152 64 C138 72, 118 62, 112 46 Z"
              fill={`url(#${uid}-leaf)`}
            />
            <path
              d="M114 48 C130 48, 142 52, 150 58"
              stroke="#A7F3D0"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              fill="none"
            />
            {/* Mango body */}
            <path
              d="M106 42 C142 42, 160 76, 148 116 C138 148, 102 162, 74 150 C52 140, 48 112, 62 84 C74 58, 86 42, 106 42 Z"
              fill={`url(#${uid}-${isKesar ? "kesar" : "alphonso"})`}
            />
            {/* Warm cheek blush */}
            <path
              d="M106 42 C142 42, 160 76, 148 116 C140 138, 122 146, 110 120 C102 96, 100 62, 106 42 Z"
              fill={`url(#${uid}-mangoBlush)`}
              fillOpacity={isKesar ? "0.7" : "0.52"}
            />
            {/* Stem */}
            <path
              d="M106 44 C106 34, 112 28, 118 24"
              stroke="#5C3A16"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Specular gloss & dew drops */}
            <ellipse
              cx="84"
              cy="82"
              rx="14"
              ry="28"
              transform="rotate(-18 84 82)"
              fill="#FFFBEB"
              fillOpacity="0.34"
            />
            <circle cx="78" cy="110" r="2.2" fill="#FFFBEB" fillOpacity="0.7" />
            <circle cx="96" cy="126" r="1.6" fill="#FFFBEB" fillOpacity="0.6" />
          </g>
        );
      }

      case "bhagwa-pomegranate": {
        return (
          <g>
            {renderShadow(100, 166, 52, 10)}
            {/* Calyx crown */}
            <path
              d="M84 44 L88 28 L96 38 L102 24 L108 38 L116 28 L120 44 Z"
              fill={`url(#${uid}-pomegCrown)`}
            />
            {/* Whole fruit sphere with 3D ridges */}
            <path
              d="M100 40 C138 40, 160 68, 158 104 C156 140, 130 160, 100 160 C70 160, 44 140, 42 104 C40 68, 62 40, 100 40 Z"
              fill={`url(#${uid}-pomegBody)`}
            />
            {/* Rim lighting */}
            <path
              d="M100 40 C66 40, 46 66, 44 100 C43 122, 54 142, 70 151"
              stroke="#FDA4AF"
              strokeOpacity="0.35"
              strokeWidth="3"
              fill="none"
            />
            {/* Specular highlight */}
            <ellipse
              cx="74"
              cy="76"
              rx="15"
              ry="24"
              transform="rotate(-24 74 76)"
              fill="#FFE4E6"
              fillOpacity="0.32"
            />
            {/* Cut aril accent wedge in front */}
            <g transform="translate(114, 106) scale(0.55)">
              <circle cx="34" cy="34" r="44" fill="#FFF1F2" stroke="#9F1239" strokeWidth="5" />
              <circle cx="34" cy="34" r="36" fill="#FB7185" fillOpacity="0.22" />
              {[
                [22, 18], [34, 15], [46, 20], [18, 32], [30, 30], [44, 32],
                [52, 42], [22, 46], [35, 45], [46, 48], [32, 56],
              ].map(([ax, ay], idx) => (
                <g key={idx}>
                  <circle cx={ax} cy={ay} r="5.6" fill="#9F1239" />
                  <circle cx={ax - 1.4} cy={ay - 1.4} r="1.7" fill="#FFE4E6" fillOpacity="0.8" />
                </g>
              ))}
            </g>
          </g>
        );
      }

      case "green-grapes":
      case "black-grapes": {
        const isBlack = artKey === "black-grapes";
        const berries: Array<[number, number, number]> = [
          [78, 68, 16], [104, 65, 16], [128, 72, 15],
          [66, 90, 15], [90, 88, 17], [116, 90, 16], [136, 94, 14],
          [74, 114, 16], [98, 113, 17], [122, 115, 15],
          [86, 136, 15], [109, 136, 15],
          [98, 154, 13],
        ];
        return (
          <g>
            {renderShadow(100, 168, 42, 8)}
            {/* Vine stem & leaf */}
            <path
              d="M98 22 C102 36, 100 50, 98 62"
              stroke="#5C4028"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M100 32 C122 18, 148 26, 140 48 C128 54, 110 46, 100 32 Z"
              fill={`url(#${uid}-leaf)`}
            />
            <path
              d="M96 34 C76 22, 56 32, 64 48 C76 52, 88 46, 96 34 Z"
              fill={`url(#${uid}-leaf)`}
              fillOpacity="0.9"
            />
            {berries.map(([cx, cy, r], i) => (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={`url(#${uid}-${isBlack ? "blackGrape" : "greenGrape"})`}
                />
                <ellipse
                  cx={cx - r * 0.3}
                  cy={cy - r * 0.32}
                  rx={r * 0.28}
                  ry={r * 0.18}
                  transform={`rotate(-25 ${cx - r * 0.3} ${cy - r * 0.32})`}
                  fill="#FFFFFF"
                  fillOpacity={isBlack ? "0.35" : "0.48"}
                />
              </g>
            ))}
          </g>
        );
      }

      case "red-apple":
      case "green-apple": {
        const isGreen = artKey === "green-apple";
        return (
          <g>
            {renderShadow(100, 166, 48, 10)}
            {/* Leaf */}
            <path
              d="M102 44 C122 24, 150 32, 138 54 C124 62, 108 54, 102 44 Z"
              fill={`url(#${uid}-leaf)`}
            />
            {/* Stem */}
            <path
              d="M100 52 C98 38, 102 28, 108 22"
              stroke="#5C3A16"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Apple silhouette */}
            <path
              d="M100 52 C116 42, 152 46, 156 88 C160 128, 134 160, 112 158 C104 157, 102 153, 100 153 C98 153, 96 157, 88 158 C66 160, 40 128, 44 88 C48 46, 84 42, 100 52 Z"
              fill={`url(#${uid}-${isGreen ? "greenApple" : "redApple"})`}
            />
            {/* Top dimple shadow */}
            <ellipse cx="100" cy="54" rx="14" ry="5" fill="#1E0B0B" fillOpacity="0.22" />
            {/* Gloss highlight */}
            <ellipse
              cx="72"
              cy="84"
              rx="13"
              ry="26"
              transform="rotate(-16 72 84)"
              fill="#FFFFFF"
              fillOpacity="0.34"
            />
            <circle cx="68" cy="118" r="2.2" fill="#FFFFFF" fillOpacity="0.65" />
            <circle cx="122" cy="96" r="1.8" fill="#FFFFFF" fillOpacity="0.45" />
          </g>
        );
      }

      case "cavendish-banana":
      case "elaichi-banana": {
        const isElaichi = artKey === "elaichi-banana";
        return (
          <g transform={isElaichi ? "scale(0.88) translate(14, 14)" : undefined}>
            {renderShadow(100, 165, 56, 9)}
            {/* Back banana */}
            <path
              d="M52 54 C68 118, 118 144, 162 126 C144 152, 86 156, 48 110 C38 96, 42 72, 52 54 Z"
              fill={`url(#${uid}-bananaDark)`}
            />
            {/* Middle banana */}
            <path
              d="M58 46 C78 108, 128 132, 166 112 C148 142, 90 146, 54 102 C44 88, 48 64, 58 46 Z"
              fill={`url(#${uid}-bananaBody)`}
            />
            {/* Front hero banana */}
            <path
              d="M66 38 C86 98, 134 118, 168 98 C152 128, 96 134, 60 92 C50 78, 54 56, 66 38 Z"
              fill={`url(#${uid}-bananaBright)`}
            />
            {/* Ridge highlight */}
            <path
              d="M72 52 C92 98, 128 114, 156 105"
              stroke="#FEF9C3"
              strokeOpacity="0.55"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            {/* Crown stem */}
            <path
              d="M46 52 L68 34 L74 44 L54 62 Z"
              fill="#654321"
            />
          </g>
        );
      }

      case "nagpur-orange":
      case "sweet-lime": {
        const isMosambi = artKey === "sweet-lime";
        return (
          <g>
            {renderShadow(100, 166, 48, 10)}
            <path
              d="M104 42 C126 24, 152 34, 142 54 C128 60, 112 54, 104 42 Z"
              fill={`url(#${uid}-leaf)`}
            />
            <circle
              cx="100"
              cy="102"
              r="56"
              fill={`url(#${uid}-${isMosambi ? "mosambi" : "orange"})`}
            />
            {/* Subtle peel pores */}
            {[
              [78, 76], [92, 68], [116, 74], [130, 90], [124, 116], [84, 126], [68, 106],
            ].map(([px, py], i) => (
              <circle
                key={i}
                cx={px}
                cy={py}
                r="1.4"
                fill={isMosambi ? "#3F6212" : "#9A3412"}
                fillOpacity="0.28"
              />
            ))}
            {/* Specular gloss */}
            <ellipse
              cx="76"
              cy="78"
              rx="15"
              ry="22"
              transform="rotate(-25 76 78)"
              fill="#FFFBEB"
              fillOpacity="0.35"
            />
            <circle cx="100" cy="48" r="4" fill="#3F6212" />
          </g>
        );
      }

      case "watermelon": {
        return (
          <g>
            {renderShadow(100, 166, 56, 10)}
            {/* Whole striped melon behind */}
            <ellipse
              cx="94"
              cy="96"
              rx="52"
              ry="48"
              fill={`url(#${uid}-melonRind)`}
            />
            {/* Dark stripes */}
            <path d="M74 52 C62 82, 62 114, 74 140" stroke="#064E3B" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.65" />
            <path d="M96 48 C90 80, 90 114, 96 144" stroke="#064E3B" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.65" />
            <path d="M118 54 C126 82, 126 112, 118 138" stroke="#064E3B" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6" />
            {/* Front juicy slice */}
            <g transform="translate(56, 94)">
              <path d="M4 30 C24 68, 84 68, 104 30 Z" fill="#15803D" />
              <path d="M9 30 C27 62, 81 62, 99 30 Z" fill="#ECFDF5" />
              <path d="M13 30 C29 57, 79 57, 95 30 Z" fill={`url(#${uid}-watermelonFlesh)`} />
              {[
                [36, 38], [52, 42], [68, 39], [46, 49], [62, 49],
              ].map(([sx, sy], i) => (
                <ellipse key={i} cx={sx} cy={sy} rx="2" ry="3.2" fill="#1F2937" />
              ))}
            </g>
          </g>
        );
      }

      case "muskmelon": {
        return (
          <g>
            {renderShadow(100, 166, 50, 10)}
            <circle cx="100" cy="100" r="54" fill={`url(#${uid}-muskmelon)`} />
            {/* Netted rind pattern */}
            <g stroke="#FEF3C7" strokeOpacity="0.42" strokeWidth="1.4" fill="none">
              <path d="M64 62 Q100 84 136 62" />
              <path d="M52 92 Q100 112 148 92" />
              <path d="M58 122 Q100 142 142 122" />
              <path d="M74 52 Q90 100 74 148" />
              <path d="M100 46 Q114 100 100 154" />
              <path d="M126 52 Q138 100 126 148" />
            </g>
            <ellipse
              cx="76"
              cy="76"
              rx="14"
              ry="20"
              transform="rotate(-24 76 76)"
              fill="#FFFBEB"
              fillOpacity="0.34"
            />
            <path d="M100 46 C100 38, 104 32, 110 28" stroke="#65A30D" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      }

      case "pink-guava": {
        return (
          <g>
            {renderShadow(100, 166, 52, 10)}
            {/* Whole guava back */}
            <circle cx="84" cy="96" r="46" fill={`url(#${uid}-guavaSkin)`} />
            <path d="M84 50 C86 38, 92 32, 98 28" stroke="#4D7C0F" strokeWidth="4" strokeLinecap="round" />
            <path d="M86 44 C104 28, 126 36, 118 52 C106 58, 92 52, 86 44 Z" fill={`url(#${uid}-leaf)`} />
            {/* Front halved pink guava */}
            <circle cx="122" cy="116" r="38" fill="#84CC16" />
            <circle cx="122" cy="116" r="34" fill="#FEF9C3" />
            <circle cx="122" cy="116" r="28" fill={`url(#${uid}-guavaPink)`} />
            {[
              [114, 108], [128, 106], [110, 120], [122, 124], [134, 118], [120, 114],
            ].map(([sx, sy], i) => (
              <circle key={i} cx={sx} cy={sy} r="1.5" fill="#FFF1F2" fillOpacity="0.85" />
            ))}
          </g>
        );
      }

      case "custard-apple": {
        return (
          <g>
            {renderShadow(100, 166, 50, 10)}
            <path d="M100 44 C100 34, 104 28, 110 24" stroke="#3F6212" strokeWidth="4.5" strokeLinecap="round" />
            <path
              d="M100 44 C134 46, 154 74, 148 112 C142 142, 122 158, 100 158 C78 158, 58 142, 52 112 C46 74, 66 46, 100 44 Z"
              fill={`url(#${uid}-sitaphal)`}
            />
            {/* Textured custard apple scales */}
            {[
              [82, 66, 14], [112, 66, 14], [68, 90, 15], [98, 88, 16], [128, 90, 15],
              [72, 116, 15], [100, 116, 16], [126, 116, 14], [86, 140, 14], [112, 140, 14],
            ].map(([cx, cy, r], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={r}
                fill={`url(#${uid}-sitaphalNode)`}
                stroke="#14532D"
                strokeOpacity="0.22"
                strokeWidth="1.4"
              />
            ))}
          </g>
        );
      }

      case "papaya": {
        return (
          <g>
            {renderShadow(100, 166, 52, 10)}
            {/* Pear-like whole papaya */}
            <path
              d="M96 36 C122 36, 142 74, 142 114 C142 144, 120 160, 96 160 C72 160, 50 144, 50 114 C50 74, 70 36, 96 36 Z"
              fill={`url(#${uid}-papayaSkin)`}
            />
            <ellipse
              cx="74"
              cy="86"
              rx="10"
              ry="24"
              transform="rotate(-14 74 86)"
              fill="#FEF3C7"
              fillOpacity="0.32"
            />
            {/* Front slice revealing coral flesh & black seeds */}
            <g transform="translate(88, 52)">
              <path
                d="M34 10 C50 10, 62 36, 62 66 C62 88, 50 102, 34 102 C18 102, 6 88, 6 66 C6 36, 18 10, 34 10 Z"
                fill="#FB923C"
                stroke="#FACC15"
                strokeWidth="3.5"
              />
              <ellipse cx="34" cy="64" rx="13" ry="26" fill="#7C2D12" fillOpacity="0.25" />
              {[
                [30, 50], [38, 52], [28, 62], [35, 64], [40, 62], [31, 74], [37, 75], [34, 83],
              ].map(([sx, sy], i) => (
                <circle key={i} cx={sx} cy={sy} r="2.6" fill="#1F2937" />
              ))}
            </g>
          </g>
        );
      }

      case "pineapple": {
        return (
          <g>
            {renderShadow(100, 168, 46, 9)}
            {/* Leafy crown */}
            <path d="M100 18 L88 64 L112 64 Z" fill="#15803D" />
            <path d="M72 26 L88 66 L104 60 Z" fill="#16A34A" />
            <path d="M128 26 L96 60 L112 66 Z" fill="#166534" />
            <path d="M58 44 L86 68 L98 62 Z" fill="#22C55E" />
            <path d="M142 44 L102 62 L114 68 Z" fill="#15803D" />
            {/* Body */}
            <rect x="58" y="60" width="84" height="102" rx="40" fill={`url(#${uid}-pineapple)`} />
            {/* Diamond crosshatch */}
            <g stroke="#92400E" strokeOpacity="0.38" strokeWidth="1.5">
              <line x1="64" y1="84" x2="128" y2="146" />
              <line x1="80" y1="68" x2="140" y2="128" />
              <line x1="60" y1="112" x2="108" y2="160" />
              <line x1="136" y1="84" x2="72" y2="146" />
              <line x1="120" y1="68" x2="60" y2="128" />
              <line x1="140" y1="112" x2="92" y2="160" />
            </g>
            <ellipse
              cx="80"
              cy="104"
              rx="12"
              ry="28"
              fill="#FEF08A"
              fillOpacity="0.28"
            />
          </g>
        );
      }

      case "dragon-fruit": {
        return (
          <g>
            {renderShadow(100, 166, 50, 10)}
            {/* Flame-like green-tipped fins */}
            <path d="M62 66 C42 48, 44 36, 68 48 Z" fill="#84CC16" />
            <path d="M138 66 C158 48, 156 36, 132 48 Z" fill="#84CC16" />
            <path d="M50 108 C30 94, 34 80, 56 90 Z" fill="#EC4899" />
            <path d="M150 108 C170 94, 166 80, 144 90 Z" fill="#84CC16" />
            <path d="M100 38 C98 16, 114 14, 112 40 Z" fill="#84CC16" />
            {/* Body */}
            <ellipse cx="100" cy="102" rx="48" ry="56" fill={`url(#${uid}-dragon)`} />
            {/* Front cross-section */}
            <ellipse cx="118" cy="116" rx="30" ry="36" fill="#DB2777" />
            <ellipse cx="118" cy="116" rx="25" ry="31" fill="#FAFAFA" />
            {[
              [110, 102], [124, 100], [106, 114], [118, 116], [130, 114],
              [110, 128], [122, 130], [116, 138], [128, 126],
            ].map(([sx, sy], i) => (
              <circle key={i} cx={sx} cy={sy} r="1.4" fill="#18181B" />
            ))}
          </g>
        );
      }
    }
  };

  return (
    <svg
      viewBox="0 0 200 185"
      className={className}
      role="img"
      aria-label={artKey.replace(/-/g, " ")}
    >
      <defs>
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#041F15" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#041F15" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#041F15" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="55%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>

        <radialGradient id={`${uid}-alphonso`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>

        <radialGradient id={`${uid}-kesar`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </radialGradient>

        <radialGradient id={`${uid}-mangoBlush`} cx="70%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`${uid}-pomegBody`} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="42%" stopColor="#BE123C" />
          <stop offset="100%" stopColor="#4C0519" />
        </radialGradient>

        <linearGradient id={`${uid}-pomegCrown`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>

        <radialGradient id={`${uid}-greenGrape`} cx="34%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="45%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#3F6212" />
        </radialGradient>

        <radialGradient id={`${uid}-blackGrape`} cx="34%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="40%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </radialGradient>

        <radialGradient id={`${uid}-redApple`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="38%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>

        <radialGradient id={`${uid}-greenApple`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#BBF7D0" />
          <stop offset="45%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>

        <linearGradient id={`${uid}-bananaBright`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
        <linearGradient id={`${uid}-bananaBody`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="65%" stopColor="#CA8A04" />
          <stop offset="100%" stopColor="#854D0E" />
        </linearGradient>
        <linearGradient id={`${uid}-bananaDark`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#713F12" />
        </linearGradient>

        <radialGradient id={`${uid}-orange`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FED7AA" />
          <stop offset="42%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#9A3412" />
        </radialGradient>

        <radialGradient id={`${uid}-mosambi`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="45%" stopColor="#A3E635" />
          <stop offset="100%" stopColor="#4D7C0F" />
        </radialGradient>

        <radialGradient id={`${uid}-melonRind`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="45%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#052E16" />
        </radialGradient>

        <linearGradient id={`${uid}-watermelonFlesh`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>

        <radialGradient id={`${uid}-muskmelon`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#92400E" />
        </radialGradient>

        <radialGradient id={`${uid}-guavaSkin`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#ECFCCB" />
          <stop offset="55%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#3F6212" />
        </radialGradient>

        <radialGradient id={`${uid}-guavaPink`} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#F9A8D4" />
          <stop offset="65%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#BE185D" />
        </radialGradient>

        <radialGradient id={`${uid}-sitaphal`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#BBF7D0" />
          <stop offset="50%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#14532D" />
        </radialGradient>
        <radialGradient id={`${uid}-sitaphalNode`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#DCFCE7" />
          <stop offset="55%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#15803D" />
        </radialGradient>

        <radialGradient id={`${uid}-papayaSkin`} cx="34%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#4D7C0F" />
        </radialGradient>

        <radialGradient id={`${uid}-pineapple`} cx="34%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="52%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>

        <radialGradient id={`${uid}-dragon`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="48%" stopColor="#DB2777" />
          <stop offset="100%" stopColor="#831843" />
        </radialGradient>
      </defs>

      {renderFruit()}
    </svg>
  );
};
