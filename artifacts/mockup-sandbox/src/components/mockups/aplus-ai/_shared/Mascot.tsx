interface MascotProps {
  size?: "sm" | "md" | "lg" | "xl";
  speaking?: boolean;
  message?: string;
  className?: string;
}

export function Mascot({ size = "md", speaking = false, message, className = "" }: MascotProps) {
  const sizes = {
    sm: { container: "w-16 h-16", star: "w-12 h-12", eyeOuter: "w-3 h-3", eyeInner: "w-1.5 h-1.5", mouth: "w-5 h-2" },
    md: { container: "w-24 h-24", star: "w-20 h-20", eyeOuter: "w-4 h-4", eyeInner: "w-2 h-2", mouth: "w-7 h-3" },
    lg: { container: "w-36 h-36", star: "w-32 h-32", eyeOuter: "w-6 h-6", eyeInner: "w-3 h-3", mouth: "w-10 h-4" },
    xl: { container: "w-48 h-48", star: "w-44 h-44", eyeOuter: "w-8 h-8", eyeInner: "w-4 h-4", mouth: "w-14 h-5" },
  };
  const s = sizes[size];

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Glow effect */}
      <div className={`absolute ${s.container} rounded-full blur-xl opacity-40`} style={{ background: "radial-gradient(circle, #7A5FFF, #2E7BFF)" }} />
      
      {/* Star body */}
      <div className={`relative ${s.container} flex items-center justify-center`}>
        <svg viewBox="0 0 100 100" className={s.star} style={{ filter: "drop-shadow(0 4px 20px rgba(46,123,255,0.5))" }}>
          <defs>
            <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2E7BFF" />
              <stop offset="100%" stopColor="#9F7AEA" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Star shape */}
          <polygon
            points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35"
            fill="url(#starGrad)"
            filter="url(#glow)"
          />
          {/* Face - eyes */}
          <circle cx="38" cy="48" r="6" fill="white" opacity="0.95" />
          <circle cx="62" cy="48" r="6" fill="white" opacity="0.95" />
          <circle cx="40" cy="49" r="3" fill="#1E3A8A" />
          <circle cx="64" cy="49" r="3" fill="#1E3A8A" />
          <circle cx="41" cy="48" r="1" fill="white" />
          <circle cx="65" cy="48" r="1" fill="white" />
          {/* Smile */}
          <path d="M 38 58 Q 50 68 62 58" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Cheek blush */}
          <circle cx="30" cy="56" r="5" fill="#FFD84D" opacity="0.4" />
          <circle cx="70" cy="56" r="5" fill="#FFD84D" opacity="0.4" />
        </svg>

        {/* Sparkles */}
        {speaking && (
          <>
            <div className="absolute top-0 right-0 w-3 h-3 rounded-full animate-pulse" style={{ background: "#FFD84D", animationDelay: "0s" }} />
            <div className="absolute top-2 left-0 w-2 h-2 rounded-full animate-pulse" style={{ background: "#22C55E", animationDelay: "0.3s" }} />
            <div className="absolute bottom-2 right-1 w-2 h-2 rounded-full animate-pulse" style={{ background: "#7A5FFF", animationDelay: "0.6s" }} />
          </>
        )}
      </div>

      {/* Speech bubble */}
      {message && (
        <div className="mt-3 relative max-w-xs">
          <div className="px-4 py-3 rounded-2xl rounded-tl-sm shadow-lg" style={{ background: "white", border: "1.5px solid #EEF4FF" }}>
            <p className="text-sm font-medium text-center" style={{ color: "#0F172A" }}>{message}</p>
          </div>
          <div className="absolute -top-2 left-4 w-4 h-4 rotate-45 rounded-sm" style={{ background: "white", borderTop: "1.5px solid #EEF4FF", borderLeft: "1.5px solid #EEF4FF" }} />
        </div>
      )}
    </div>
  );
}
