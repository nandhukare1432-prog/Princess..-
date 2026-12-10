import {useState} from 'react';
import {Package} from 'lucide-react';
import {ProductColor, SvgArtworkType} from '../types';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  svgArtwork?: SvgArtworkType;
  activeColor?: ProductColor;
  className?: string;
}

function StudioSvgArtwork({type, color}: {type: SvgArtworkType; color?: ProductColor}) {
  const primary = color?.hex ?? '#1D4ED8';
  const secondary = color?.accentHex ?? '#0F172A';

  if (type === 'court-sneaker') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Minimalist leather court sneaker">
        <defs>
          <radialGradient id="floorShadowShoe" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="leatherSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
        </defs>
        <ellipse cx="204" cy="236" rx="138" ry="18" fill="url(#floorShadowShoe)" />
        <path
          d="M72 204 C70 222, 82 230, 108 230 L306 230 C328 230, 338 220, 336 204 L330 194 L76 194 Z"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <line x1="84" y1="212" x2="326" y2="212" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="5 4" />
        <path
          d="M76 196 C78 158, 92 126, 114 114 C128 134, 154 140, 180 120 L212 96 C222 114, 248 144, 294 158 C320 166, 336 178, 332 196 Z"
          fill={primary === '#1E293B' ? '#1E293B' : 'url(#leatherSheen)'}
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <path d="M84 144 C92 126, 104 116, 116 114 L126 154 L80 162 Z" fill={primary} />
        <path
          d="M126 184 C156 176, 188 164, 218 142"
          fill="none"
          stroke={primary === '#1E293B' ? '#475569' : '#CBD5E1'}
          strokeWidth="2"
        />
        <path d="M186 116 L216 92 L226 108 L198 130 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <g stroke={primary === '#1E293B' ? '#64748B' : '#FFFFFF'} strokeWidth="4.5" strokeLinecap="round">
          <line x1="210" y1="112" x2="232" y2="122" />
          <line x1="224" y1="126" x2="248" y2="136" />
          <line x1="240" y1="140" x2="264" y2="148" />
        </g>
        <g stroke="#94A3B8" strokeWidth="1.2">
          <circle cx="210" cy="112" r="2.2" fill="#FFFFFF" />
          <circle cx="224" cy="126" r="2.2" fill="#FFFFFF" />
          <circle cx="240" cy="140" r="2.2" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (type === 'hoodie') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Heavyweight loopback hoodie">
        <defs>
          <radialGradient id="hoodieShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hoodieBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="264" rx="112" ry="12" fill="url(#hoodieShadow)" />
        <path
          d="M132 76 L72 152 L88 228 L112 224 L112 166 L136 128 Z"
          fill="url(#hoodieBody)"
          stroke="#0F172A"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <path
          d="M268 76 L328 152 L312 228 L288 224 L288 166 L264 128 Z"
          fill="url(#hoodieBody)"
          stroke="#0F172A"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <rect x="86" y="218" width="26" height="14" rx="3" fill={secondary} />
        <rect x="288" y="218" width="26" height="14" rx="3" fill={secondary} />
        <path
          d="M132 74 L268 74 L274 244 L126 244 Z"
          fill="url(#hoodieBody)"
          stroke="#0F172A"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <rect x="126" y="232" width="148" height="18" rx="3" fill={secondary} />
        <path
          d="M156 76 C154 44, 174 30, 200 30 C226 30, 246 44, 244 76 C228 96, 172 96, 156 76 Z"
          fill={secondary}
          stroke="#0F172A"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        <path d="M168 72 C178 86, 222 86, 232 72" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="2" />
        <path
          d="M152 184 L248 184 L256 226 L144 226 Z"
          fill={secondary}
          fillOpacity="0.35"
          stroke="#FFFFFF"
          strokeOpacity="0.12"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (type === 'trail-boot') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Alpine weatherproof trail boot">
        <defs>
          <radialGradient id="bootShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="202" cy="242" rx="130" ry="16" fill="url(#bootShadow)" />
        <path
          d="M84 212 L322 212 L324 226 L306 232 L292 226 L278 232 L264 226 L248 232 L234 226 L218 232 L198 226 L180 232 L162 226 L144 232 L126 226 L108 232 L90 226 Z"
          fill="#1E293B"
        />
        <rect x="86" y="198" width="234" height="15" rx="4" fill="#334155" />
        <path
          d="M92 198 L94 94 C112 86, 152 86, 174 96 L196 138 C222 152, 266 156, 304 170 C318 176, 322 186, 320 198 Z"
          fill={primary}
          stroke={secondary}
          strokeWidth="2"
        />
        <path d="M92 94 C112 84, 152 84, 176 94 L172 114 C148 106, 114 106, 92 114 Z" fill={secondary} />
        <g fill="#D97706">
          <circle cx="172" cy="112" r="3.5" />
          <circle cx="182" cy="128" r="3.5" />
          <circle cx="194" cy="144" r="3.5" />
        </g>
        <g stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round">
          <line x1="172" y1="112" x2="196" y2="120" />
          <line x1="182" y1="128" x2="210" y2="136" />
          <line x1="194" y1="144" x2="226" y2="152" />
        </g>
      </svg>
    );
  }

  if (type === 'gas-stove') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="3-Burner Toughened Glass Gas Stove">
        <defs>
          <radialGradient id="stoveShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="240" rx="152" ry="16" fill="url(#stoveShadow)" />
        {/* Base Body */}
        <path d="M44 198 L356 198 L348 228 L52 228 Z" fill={secondary} />
        {/* Toughened Glass Deck */}
        <polygon points="74,104 326,104 360,198 40,198" fill={primary} stroke="#475569" strokeWidth="2" />
        <line x1="78" y1="108" x2="322" y2="108" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" />
        {/* Left Jumbo Burner */}
        <ellipse cx="122" cy="152" rx="34" ry="17" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
        <ellipse cx="122" cy="149" rx="18" ry="9" fill="#B45309" stroke="#F59E0B" strokeWidth="1.5" />
        {/* Center Simmer Burner */}
        <ellipse cx="200" cy="134" rx="22" ry="11" fill="#334155" stroke="#94A3B8" strokeWidth="1.8" />
        <ellipse cx="200" cy="132" rx="11" ry="5.5" fill="#B45309" stroke="#F59E0B" strokeWidth="1.2" />
        {/* Right Medium Burner */}
        <ellipse cx="278" cy="152" rx="30" ry="15" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
        <ellipse cx="278" cy="149" rx="15" ry="7.5" fill="#B45309" stroke="#F59E0B" strokeWidth="1.5" />
        {/* Front Knobs */}
        <g fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5">
          <circle cx="130" cy="212" r="9" />
          <circle cx="200" cy="212" r="9" />
          <circle cx="270" cy="212" r="9" />
        </g>
        <g stroke="#F97316" strokeWidth="2" strokeLinecap="round">
          <line x1="130" y1="206" x2="130" y2="212" />
          <line x1="200" y1="206" x2="200" y2="212" />
          <line x1="270" y1="206" x2="270" y2="212" />
        </g>
      </svg>
    );
  }

  if (type === 'luggage') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Hardside Cabin Trolley Suitcase">
        <defs>
          <radialGradient id="luggageShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="262" rx="90" ry="12" fill="url(#luggageShadow)" />
        {/* Telescopic Handle */}
        <path d="M174 74 L174 34 L226 34 L226 74" fill="none" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
        <rect x="168" y="28" width="64" height="10" rx="5" fill="#0F172A" />
        {/* Wheels */}
        <circle cx="146" cy="252" r="10" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
        <circle cx="254" cy="252" r="10" fill="#0F172A" stroke="#64748B" strokeWidth="2" />
        {/* Hardside Shell */}
        <rect x="128" y="68" width="144" height="176" rx="22" fill={primary} stroke={secondary} strokeWidth="2.5" />
        {/* Ribbed Lines */}
        <g stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="2.5" strokeLinecap="round">
          <line x1="154" y1="90" x2="154" y2="224" />
          <line x1="184" y1="84" x2="184" y2="230" />
          <line x1="216" y1="84" x2="216" y2="230" />
          <line x1="246" y1="90" x2="246" y2="224" />
        </g>
        {/* TSA Lock */}
        <rect x="260" y="132" width="12" height="32" rx="4" fill="#0F172A" />
      </svg>
    );
  }

  if (type === 'grocery-pack') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Daily Kitchen Essentials Grocery Bundle">
        <defs>
          <radialGradient id="grocShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="200" cy="252" rx="126" ry="14" fill="url(#grocShadow)" />
        {/* Rice Bag */}
        <rect x="96" y="88" width="96" height="148" rx="14" fill={primary} stroke="#0F172A" strokeOpacity="0.15" strokeWidth="2" />
        <rect x="112" y="118" width="64" height="58" rx="8" fill="#FFFFFF" fillOpacity="0.92" />
        <text x="144" y="144" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">BASMATI</text>
        <text x="144" y="160" textAnchor="middle" fill={primary} fontSize="10" fontWeight="600">2 KG</text>
        {/* Cold-Pressed Oil Bottle */}
        <rect x="208" y="106" width="52" height="130" rx="12" fill={secondary} fillOpacity="0.9" stroke="#0F172A" strokeOpacity="0.12" strokeWidth="2" />
        <rect x="222" y="86" width="24" height="22" rx="4" fill="#B45309" />
        <rect x="214" y="142" width="40" height="44" rx="6" fill="#FFFFFF" />
        <text x="234" y="166" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="700">OIL 1L</text>
        {/* Honey Jar */}
        <rect x="272" y="156" width="48" height="80" rx="10" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
        <rect x="278" y="144" width="36" height="14" rx="4" fill="#1E293B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label="Flagship 5G Smartphone">
      <defs>
        <radialGradient id="phoneShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="phoneBack" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
        <linearGradient id="phoneScreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="55%" stopColor="#1E293B" />
          <stop offset="100%" stopColor={primary} />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="264" rx="108" ry="12" fill="url(#phoneShadow)" />
      <rect x="118" y="34" width="110" height="218" rx="18" fill="url(#phoneBack)" stroke="#94A3B8" strokeWidth="2.5" />
      <rect x="130" y="48" width="44" height="58" rx="11" fill="#0F172A" fillOpacity="0.72" stroke="#CBD5E1" strokeOpacity="0.4" />
      <circle cx="144" cy="64" r="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
      <circle cx="144" cy="88" r="8" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
      <circle cx="163" cy="76" r="5" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
      <rect x="176" y="42" width="112" height="218" rx="18" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2.5" />
      <rect x="182" y="48" width="100" height="206" rx="13" fill="url(#phoneScreen)" />
      <circle cx="232" cy="58" r="2.5" fill="#020617" />
      <text x="232" y="102" textAnchor="middle" fill="#F8FAFC" fontSize="22" fontWeight="600" fontFamily="Outfit, sans-serif">
        10:09
      </text>
      <text x="232" y="118" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
        5G · 120Hz LTPO
      </text>
    </svg>
  );
}

export function ProductVisual({name, imageUrl, svgArtwork, activeColor, className = ''}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (svgArtwork) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-[#F1F5F9] p-4 ${className}`}>
        <StudioSvgArtwork type={svgArtwork} color={activeColor} />
      </div>
    );
  }

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-[#F1F5F9] text-slate-400 p-4 ${className}`}>
      <Package className="w-8 h-8 mb-2 stroke-[1.5]" />
      <span className="text-xs font-medium text-center text-slate-500 line-clamp-2">{name}</span>
    </div>
  );
}
