import React, { useState } from 'react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const StudioImage: React.FC<StudioImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'ARCHIVAL PLATE',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-[#F4F4F4] text-[#111111] flex flex-col justify-between p-6 border border-[#E0E0E0] ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
          ARCHIVE PLATE
        </span>
        <div className="my-auto py-6">
          <div className="w-6 h-[1px] bg-[#111111] mb-3" />
          <p className="font-editorial text-base font-medium text-[#111111]">{fallbackTitle}</p>
        </div>
        <span className="text-[11px] text-[#666666]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface PaginationSquaresProps {
  activeIndex: 0 | 1 | 2;
  onSelect?: (idx: 0 | 1 | 2) => void;
  dark?: boolean;
}

export const PaginationSquares: React.FC<PaginationSquaresProps> = ({
  activeIndex,
  onSelect,
  dark = false,
}) => {
  const squares: Array<0 | 1 | 2> = [0, 1, 2];
  return (
    <div className="inline-flex items-center gap-1.5" aria-label="Plate pagination indicator">
      {squares.map((idx) => {
        const isActive = idx === activeIndex;
        const baseColor = dark
          ? isActive
            ? 'bg-[#FFFFFF] border-[#FFFFFF]'
            : 'bg-transparent border-[#666666]'
          : isActive
          ? 'bg-[#111111] border-[#111111]'
          : 'bg-transparent border-[#111111]/40';

        if (onSelect) {
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Select view ${idx + 1}`}
              className={`w-2 h-2 border transition-opacity cursor-pointer ${baseColor}`}
            />
          );
        }

        return <span key={idx} className={`w-2 h-2 border block ${baseColor}`} />;
      })}
    </div>
  );
};

interface CadProjectDrawingProps {
  variant: 'plan' | 'section' | 'axonometric';
  code: string;
  areaSqm: string;
}

export const CadProjectDrawing: React.FC<CadProjectDrawingProps> = ({
  variant,
  code,
  areaSqm,
}) => {
  return (
    <div className="w-full h-full bg-[#F4F4F4] border border-[#E0E0E0] p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
        <span>DWG {code}</span>
        <span>{areaSqm}</span>
      </div>

      <div className="my-auto py-6 flex items-center justify-center">
        {variant === 'plan' && (
          <svg viewBox="0 0 380 200" className="w-full max-w-md h-auto" fill="none">
            <rect x="30" y="30" width="320" height="140" stroke="#111111" strokeWidth="1.25" />
            <rect x="65" y="55" width="120" height="90" stroke="#111111" strokeWidth="1" />
            <rect x="185" y="55" width="130" height="55" stroke="#111111" strokeWidth="1" />
            <line x1="185" y1="110" x2="315" y2="110" stroke="#666666" strokeWidth="0.8" strokeDasharray="3 3" />
            <line x1="15" y1="100" x2="365" y2="100" stroke="#111111" strokeWidth="0.75" strokeDasharray="6 3" />
            <rect x="182" y="97" width="6" height="6" fill="#111111" />
            <text x="190" y="188" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="JetBrains Mono, monospace">
              MONOLITHIC FLOORPLAN · AXIS A–F
            </text>
          </svg>
        )}

        {variant === 'section' && (
          <svg viewBox="0 0 380 200" className="w-full max-w-md h-auto" fill="none">
            <line x1="20" y1="165" x2="360" y2="165" stroke="#111111" strokeWidth="1.2" />
            <rect x="70" y="110" width="110" height="55" stroke="#111111" strokeWidth="1.2" />
            <polygon points="40,55 340,55 340,110 70,110 40,95" stroke="#111111" strokeWidth="1.5" fill="rgba(17,17,17,0.03)" />
            <line x1="140" y1="55" x2="140" y2="110" stroke="#111111" strokeWidth="1" />
            <line x1="210" y1="55" x2="210" y2="110" stroke="#111111" strokeWidth="1" />
            <line x1="280" y1="55" x2="280" y2="110" stroke="#111111" strokeWidth="1" />
            <text x="190" y="186" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="JetBrains Mono, monospace">
              LONG-SPAN STRUCTURAL SECTION · SCALE 1:100
            </text>
          </svg>
        )}

        {variant === 'axonometric' && (
          <svg viewBox="0 0 380 200" className="w-full max-w-md h-auto" fill="none">
            <polygon points="190,24 325,84 190,144 55,84" stroke="#111111" strokeWidth="1.25" />
            <polygon points="190,52 325,112 190,172 55,112" stroke="#666666" strokeWidth="1" />
            <line x1="190" y1="24" x2="190" y2="172" stroke="#111111" strokeWidth="1" />
            <line x1="55" y1="84" x2="55" y2="112" stroke="#111111" strokeWidth="1" />
            <line x1="325" y1="84" x2="325" y2="112" stroke="#111111" strokeWidth="1" />
            <line x1="122" y1="54" x2="257" y2="114" stroke="#111111" strokeWidth="0.9" strokeDasharray="3 3" />
            <line x1="257" y1="54" x2="122" y2="114" stroke="#111111" strokeWidth="0.9" strokeDasharray="3 3" />
            <text x="190" y="190" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="JetBrains Mono, monospace">
              URBAN MASTERPLAN AXONOMETRIC
            </text>
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between font-mono-label text-[10px] tracking-[0.1em] uppercase text-[#666666]">
        <span>SCALE 1:100</span>
        <span>MONOCHROME STUDY</span>
      </div>
    </div>
  );
};
