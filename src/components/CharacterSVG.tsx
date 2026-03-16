"use client";

import { CharacterKey } from "@/lib/diagnosis";

type CharacterProps = {
  type: CharacterKey;
  color: string;
};

export function CharacterSVG({ type, color }: CharacterProps) {
  const chars = {
    pioneer: <PioneerChar color={color} />,
    guardian: <GuardianChar color={color} />,
    explorer: <ExplorerChar color={color} />,
    dreamer: <DreamerChar color={color} />,
  };
  return (
    <div className="character-container flex items-center justify-center">
      {chars[type]}
    </div>
  );
}

function PioneerChar({ color }: { color: string }) {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Glow */}
      <ellipse cx="60" cy="155" rx="35" ry="6" fill={color} opacity="0.2" />
      {/* Body - dynamic pose */}
      <rect x="38" y="75" width="44" height="50" rx="8" fill={color} opacity="0.9" />
      {/* Chest detail */}
      <rect x="46" y="82" width="28" height="18" rx="4" fill="rgba(255,255,255,0.15)" />
      <polygon points="60,85 55,93 65,93" fill="rgba(255,255,255,0.5)" />
      {/* Head */}
      <ellipse cx="60" cy="52" rx="22" ry="22" fill={color} opacity="0.95" />
      {/* Face */}
      <ellipse cx="60" cy="52" rx="18" ry="18" fill="rgba(255,255,255,0.08)" />
      {/* Eyes - determined */}
      <ellipse cx="52" cy="48" rx="5" ry="5" fill="white" />
      <ellipse cx="68" cy="48" rx="5" ry="5" fill="white" />
      <ellipse cx="53" cy="49" rx="3" ry="3" fill="#1a1a2e" />
      <ellipse cx="69" cy="49" rx="3" ry="3" fill="#1a1a2e" />
      <ellipse cx="54" cy="48" rx="1.2" ry="1.2" fill="white" />
      <ellipse cx="70" cy="48" rx="1.2" ry="1.2" fill="white" />
      {/* Smile */}
      <path d="M53 57 Q60 62 67 57" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Arms - raised up */}
      <rect x="14" y="70" width="25" height="12" rx="6" fill={color} opacity="0.9" transform="rotate(-30, 26, 76)" />
      <rect x="81" y="70" width="25" height="12" rx="6" fill={color} opacity="0.9" transform="rotate(30, 94, 76)" />
      {/* Rocket/fist left */}
      <circle cx="12" cy="62" r="8" fill={color} />
      <polygon points="12,50 8,62 16,62" fill="rgba(255,200,0,0.8)" />
      {/* Right fist */}
      <circle cx="108" cy="62" r="8" fill={color} />
      {/* Legs */}
      <rect x="38" y="120" width="18" height="30" rx="6" fill={color} opacity="0.85" />
      <rect x="64" y="120" width="18" height="30" rx="6" fill={color} opacity="0.85" />
      {/* Shoes */}
      <rect x="34" y="146" width="24" height="10" rx="5" fill={color} />
      <rect x="62" y="146" width="24" height="10" rx="5" fill={color} />
      {/* Hair - spiky */}
      <path d="M38 32 L42 22 L48 30 L52 18 L58 28 L62 16 L68 28 L74 20 L78 32" stroke={color} strokeWidth="3" fill="none" strokeLinejoin="round" />
      {/* Star badge */}
      <polygon points="60,4 62,10 68,10 63,14 65,20 60,16 55,20 57,14 52,10 58,10" fill="#FFD700" opacity="0.9" />
    </svg>
  );
}

function GuardianChar({ color }: { color: string }) {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="60" cy="155" rx="35" ry="6" fill={color} opacity="0.2" />
      {/* Shield body */}
      <rect x="36" y="72" width="48" height="55" rx="10" fill={color} opacity="0.9" />
      {/* Shield emblem */}
      <path d="M60 78 L60 110 M48 84 L72 84 M50 94 L70 94" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <polygon points="60,80 56,88 64,88" fill="rgba(255,255,255,0.4)" />
      {/* Head */}
      <ellipse cx="60" cy="50" rx="22" ry="22" fill={color} opacity="0.95" />
      {/* Helmet top */}
      <path d="M40 42 Q60 28 80 42" fill={color} />
      <path d="M38 44 Q60 26 82 44" stroke={color} strokeWidth="3" fill="none" />
      {/* Visor */}
      <path d="M42 50 Q60 44 78 50" fill="rgba(0,200,255,0.2)" stroke="rgba(0,200,255,0.5)" strokeWidth="1.5" />
      {/* Eyes */}
      <ellipse cx="52" cy="50" rx="5" ry="4" fill="white" />
      <ellipse cx="68" cy="50" rx="5" ry="4" fill="white" />
      <ellipse cx="52" cy="51" rx="3" ry="3" fill="#1a1a2e" />
      <ellipse cx="68" cy="51" rx="3" ry="3" fill="#1a1a2e" />
      <ellipse cx="53" cy="50" rx="1.2" ry="1.2" fill="white" />
      <ellipse cx="69" cy="50" rx="1.2" ry="1.2" fill="white" />
      {/* Calm smile */}
      <path d="M54 58 Q60 62 66 58" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Arms - crossed/guarding */}
      <rect x="16" y="76" width="24" height="11" rx="5.5" fill={color} opacity="0.9" transform="rotate(-15, 28, 81)" />
      <rect x="80" y="76" width="24" height="11" rx="5.5" fill={color} opacity="0.9" transform="rotate(15, 92, 81)" />
      {/* Hands */}
      <ellipse cx="17" cy="70" rx="8" ry="7" fill={color} />
      <ellipse cx="103" cy="70" rx="8" ry="7" fill={color} />
      {/* Shield icons on hands */}
      <path d="M17 66 L17 74 M13 70 L21 70" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
      {/* Legs */}
      <rect x="37" y="122" width="18" height="28" rx="6" fill={color} opacity="0.85" />
      <rect x="65" y="122" width="18" height="28" rx="6" fill={color} opacity="0.85" />
      {/* Boots */}
      <rect x="33" y="146" width="24" height="10" rx="5" fill={color} />
      <rect x="63" y="146" width="24" height="10" rx="5" fill={color} />
      {/* Glow ring */}
      <circle cx="60" cy="50" r="26" stroke={color} strokeWidth="1" strokeDasharray="4 6" fill="none" opacity="0.4" />
    </svg>
  );
}

function ExplorerChar({ color }: { color: string }) {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="60" cy="155" rx="35" ry="6" fill={color} opacity="0.2" />
      {/* Robe/coat body */}
      <path d="M34 74 L86 74 L90 130 L30 130 Z" fill={color} opacity="0.85" rx="6" />
      {/* Inner layer */}
      <rect x="44" y="74" width="32" height="50" rx="4" fill="rgba(255,255,255,0.08)" />
      {/* Book/device detail */}
      <rect x="48" y="85" width="24" height="18" rx="3" fill="rgba(255,255,255,0.15)" />
      <path d="M50 90 L70 90 M50 94 L70 94 M50 98 L64 98" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      {/* Head */}
      <ellipse cx="60" cy="50" rx="22" ry="22" fill={color} opacity="0.95" />
      {/* Glasses */}
      <circle cx="51" cy="49" r="7" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="rgba(255,255,255,0.05)" />
      <circle cx="69" cy="49" r="7" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="rgba(255,255,255,0.05)" />
      <path d="M58 49 L62 49" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
      <path d="M44 47 L42 44" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
      <path d="M76 47 L78 44" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
      {/* Eyes behind glasses */}
      <ellipse cx="51" cy="49" rx="3" ry="3" fill="#1a1a2e" />
      <ellipse cx="69" cy="49" rx="3" ry="3" fill="#1a1a2e" />
      <ellipse cx="52" cy="48" rx="1.2" ry="1.2" fill="white" />
      <ellipse cx="70" cy="48" rx="1.2" ry="1.2" fill="white" />
      {/* Thoughtful smile */}
      <path d="M54 58 Q60 63 66 58" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Hair */}
      <path d="M40 38 Q60 28 80 38 Q82 36 80 32 Q60 22 40 32 Q38 36 40 38Z" fill={color} />
      {/* Arms */}
      <rect x="14" y="78" width="22" height="10" rx="5" fill={color} opacity="0.9" transform="rotate(10, 25, 83)" />
      <rect x="84" y="75" width="22" height="10" rx="5" fill={color} opacity="0.9" transform="rotate(-20, 95, 80)" />
      {/* Holding items */}
      <rect x="8" y="86" width="12" height="16" rx="2" fill={color} opacity="0.7" />
      <circle cx="107" cy="76" r="8" stroke={color} strokeWidth="2" fill="none" />
      <path d="M110 79 L114 83" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Legs */}
      <rect x="38" y="126" width="18" height="24" rx="6" fill={color} opacity="0.85" />
      <rect x="64" y="126" width="18" height="24" rx="6" fill={color} opacity="0.85" />
      {/* Shoes */}
      <rect x="34" y="146" width="24" height="10" rx="5" fill={color} />
      <rect x="62" y="146" width="24" height="10" rx="5" fill={color} />
      {/* Stars around */}
      <polygon points="20,30 21,33 24,33 22,35 23,38 20,36 17,38 18,35 16,33 19,33" fill={color} opacity="0.6" />
      <polygon points="96,40 97,44 101,44 98,46 99,50 96,48 93,50 94,46 91,44 95,44" fill={color} opacity="0.5" />
    </svg>
  );
}

function DreamerChar({ color }: { color: string }) {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="60" cy="155" rx="35" ry="6" fill={color} opacity="0.2" />
      {/* Flowing dress/outfit */}
      <path d="M36 74 Q30 120 28 132 L92 132 Q90 120 84 74 Z" fill={color} opacity="0.8" />
      {/* Dress sparkles */}
      <circle cx="45" cy="95" r="1.5" fill="rgba(255,255,255,0.5)" />
      <circle cx="70" cy="105" r="2" fill="rgba(255,255,255,0.4)" />
      <circle cx="55" cy="118" r="1.5" fill="rgba(255,255,255,0.5)" />
      <circle cx="78" cy="88" r="1" fill="rgba(255,255,255,0.6)" />
      {/* Body top */}
      <rect x="40" y="74" width="40" height="30" rx="8" fill={color} opacity="0.95" />
      {/* Heart detail */}
      <path d="M60 82 C60 82 56 78 52 81 C48 84 52 90 60 95 C68 90 72 84 68 81 C64 78 60 82 60 82Z" fill="rgba(255,255,255,0.25)" />
      {/* Head */}
      <ellipse cx="60" cy="50" rx="22" ry="22" fill={color} opacity="0.95" />
      {/* Dreamy eyes */}
      <path d="M44 48 Q51 43 58 48" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M62 48 Q69 43 76 48" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="51" cy="49" rx="3.5" ry="3" fill="#1a1a2e" />
      <ellipse cx="69" cy="49" rx="3.5" ry="3" fill="#1a1a2e" />
      <ellipse cx="52" cy="48" rx="1.5" ry="1.5" fill="white" />
      <ellipse cx="70" cy="48" rx="1.5" ry="1.5" fill="white" />
      {/* Blush */}
      <ellipse cx="46" cy="55" rx="5" ry="3" fill="rgba(255,150,150,0.3)" />
      <ellipse cx="74" cy="55" rx="5" ry="3" fill="rgba(255,150,150,0.3)" />
      {/* Gentle smile */}
      <path d="M52 59 Q60 65 68 59" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Flowing hair */}
      <path d="M38 44 Q36 30 44 26 Q60 18 76 26 Q84 30 82 44 Q76 28 60 26 Q44 28 38 44Z" fill={color} />
      <path d="M82 44 Q86 52 88 62 Q82 50 82 44" fill={color} opacity="0.8" />
      <path d="M38 44 Q34 52 32 62 Q38 50 38 44" fill={color} opacity="0.8" />
      {/* Arms - floating */}
      <path d="M28 80 Q22 72 18 65" stroke={color} strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.9" />
      <path d="M92 80 Q98 72 102 65" stroke={color} strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.9" />
      {/* Hands */}
      <ellipse cx="16" cy="62" rx="7" ry="7" fill={color} />
      <ellipse cx="104" cy="62" rx="7" ry="7" fill={color} />
      {/* Stars and sparkles */}
      <path d="M14 45 L15 48 L18 48 L16 50 L17 53 L14 51 L11 53 L12 50 L10 48 L13 48Z" fill={color} opacity="0.7" />
      <path d="M100 40 L101 44 L105 44 L102 46 L103 50 L100 48 L97 50 L98 46 L95 44 L99 44Z" fill={color} opacity="0.6" />
      <circle cx="25" cy="58" r="2" fill={color} opacity="0.5" />
      <circle cx="95" cy="55" r="2" fill={color} opacity="0.5" />
      {/* Legs (partially hidden by skirt) */}
      <rect x="38" y="128" width="18" height="24" rx="6" fill={color} opacity="0.7" />
      <rect x="64" y="128" width="18" height="24" rx="6" fill={color} opacity="0.7" />
      <rect x="34" y="146" width="24" height="10" rx="5" fill={color} />
      <rect x="62" y="146" width="24" height="10" rx="5" fill={color} />
    </svg>
  );
}
