import { useState } from 'react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectArtworkProps {
  project: PortfolioProject;
  className?: string;
  showSwissGrid?: boolean;
}

function VesperaTypePlate() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#16115E] p-6 sm:p-8 select-none">
      {/* Subtle architectural registration grid */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="0" y1="60" x2="400" y2="60" stroke="#3730AA" strokeWidth="0.7" />
        <line x1="0" y1="188" x2="400" y2="188" stroke="#FFC85C" strokeWidth="0.85" strokeDasharray="3 3" />
        <line x1="0" y1="226" x2="400" y2="226" stroke="#3730AA" strokeWidth="0.7" />
        <line x1="133" y1="0" x2="133" y2="300" stroke="#3730AA" strokeWidth="0.6" />
        <line x1="266" y1="0" x2="266" y2="300" stroke="#3730AA" strokeWidth="0.6" />
        <circle cx="326" cy="96" r="44" fill="none" stroke="#FF653F" strokeWidth="0.9" opacity="0.7" />
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-[#B9B2DF] tabular-nums">
        <span>Reelio Visual System</span>
        <span className="text-[#FFC85C]">24px Optical Grid</span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <div className="font-display text-7xl sm:text-8xl font-bold leading-none tracking-[-0.05em] text-[#FAF7F2]">
          Aa<span className="text-[#FF653F]">.</span>
        </div>
        <div className="mt-3 flex items-baseline justify-between pt-2.5 font-display text-lg sm:text-xl font-medium tracking-tight text-[#FFC85C]">
          <span>Reelio · Icon &amp; Type</span>
          <span className="font-mono text-xs text-[#A69ED6] tabular-nums">0123456789</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-[#A69ED6]">
        <span>Adobe Illustrator · Figma</span>
        <span>Custom UI Iconography</span>
      </div>
    </div>
  );
}

function VectorDriftPlate() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#100C47] select-none">
      <svg
        className="h-full w-full"
        viewBox="0 0 480 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="480" height="360" fill="#100C47" />

        {/* Orbital radar rings */}
        <circle cx="240" cy="180" r="145" fill="none" stroke="#3730AA" strokeWidth="1" opacity="0.6" />
        <circle cx="240" cy="180" r="95" fill="none" stroke="#FF653F" strokeWidth="1" strokeDasharray="4 6" opacity="0.55" />
        <circle cx="240" cy="180" r="46" fill="none" stroke="#3730AA" strokeWidth="1" opacity="0.6" />

        {/* Trajectory curve */}
        <path
          d="M 55 280 Q 175 245, 232 178 T 368 122"
          fill="none"
          stroke="#FFC85C"
          strokeWidth="1.75"
          strokeDasharray="6 4"
          opacity="0.75"
        />

        {/* Meteor hazards */}
        <polygon points="118,92 146,104 138,136 105,126" fill="#241E87" stroke="#FF653F" strokeWidth="1.2" />
        <polygon points="342,226 382,216 394,254 358,270 332,250" fill="#241E87" stroke="#FF653F" strokeWidth="1.2" />
        <polygon points="168,266 196,258 206,286 178,298" fill="#241E87" stroke="#3730AA" strokeWidth="1.2" />

        {/* Click waypoint target */}
        <circle cx="368" cy="122" r="14" fill="none" stroke="#FFC85C" strokeWidth="1.2" opacity="0.55" />
        <polygon points="368,113 377,122 368,131 359,122" fill="#FFC85C" />

        {/* Rocket ship */}
        <g transform="translate(232, 178) rotate(-32)">
          <polygon points="18,0 -11,-10 -6,0 -11,10" fill="#FAF7F2" stroke="#FFC85C" strokeWidth="1.5" />
        </g>

        {/* Subtle HUD annotations */}
        <text x="28" y="36" fill="#A69ED6" fontSize="11" fontFamily="JetBrains Mono, monospace">
          ROCKET SHIP · UNITY 6 &amp; C#
        </text>
        <text x="28" y="334" fill="#FFC85C" fontSize="11" fontFamily="JetBrains Mono, monospace">
          PLAYABLE IN CASE STUDY
        </text>
      </svg>
    </div>
  );
}

function VellumSyncPlate() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#100C47] select-none">
      <svg
        className="h-full w-full"
        viewBox="0 0 480 360"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="480" height="360" fill="#100C47" />

        {/* Subtle dot grid */}
        <pattern id="vellumDots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="#3730AA" />
        </pattern>
        <rect width="480" height="360" fill="url(#vellumDots)" />

        {/* System architecture edges */}
        <line x1="120" y1="120" x2="240" y2="182" stroke="#3730AA" strokeWidth="1.5" />
        <line x1="360" y1="115" x2="240" y2="182" stroke="#FFC85C" strokeWidth="1.6" />
        <line x1="240" y1="182" x2="152" y2="262" stroke="#FF653F" strokeWidth="1.4" />
        <line x1="240" y1="182" x2="342" y2="262" stroke="#FFC85C" strokeWidth="1.4" strokeDasharray="4 4" />

        {/* Role & database nodes */}
        <g transform="translate(120, 120)">
          <rect x="-50" y="-22" width="100" height="44" fill="#221C7F" />
          <text x="0" y="-3" textAnchor="middle" fill="#FAF7F2" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Admin Portal
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#A69ED6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Hashed Auth
          </text>
        </g>

        <g transform="translate(360, 115)">
          <rect x="-52" y="-22" width="104" height="44" fill="#221C7F" />
          <text x="0" y="-3" textAnchor="middle" fill="#FAF7F2" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Doctor View
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#FFC85C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Visits &amp; Labs
          </text>
        </g>

        <g transform="translate(240, 182)">
          <rect x="-58" y="-24" width="116" height="48" fill="#2D269C" />
          <text x="0" y="-3" textAnchor="middle" fill="#FAF7F2" fontSize="11" fontFamily="JetBrains Mono, monospace">
            PHP + RBAC
          </text>
          <text x="0" y="12" textAnchor="middle" fill="#FFC85C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Patient Search
          </text>
        </g>

        <g transform="translate(152, 262)">
          <rect x="-50" y="-19" width="100" height="38" fill="#221C7F" />
          <text x="0" y="4" textAnchor="middle" fill="#CBC6E8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            MySQL Core
          </text>
        </g>

        <g transform="translate(342, 262)">
          <rect x="-52" y="-19" width="104" height="38" fill="#221C7F" />
          <text x="0" y="4" textAnchor="middle" fill="#FAF7F2" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Audit Triggers
          </text>
        </g>

        <text x="28" y="36" fill="#A69ED6" fontSize="11" fontFamily="JetBrains Mono, monospace">
          MEDISYNC · PATIENT RECORDS SYSTEM
        </text>
      </svg>
    </div>
  );
}

export function ProjectArtwork({
  project,
  className = '',
  showSwissGrid = false,
}: ProjectArtworkProps) {
  const [imgError, setImgError] = useState(false);

  const renderVisual = () => {
    if (project.customPlate === 'vespera') {
      return <VesperaTypePlate />;
    }
    if (project.customPlate === 'vectordrift') {
      return <VectorDriftPlate />;
    }
    if (project.customPlate === 'vellum') {
      return <VellumSyncPlate />;
    }

    if (project.image && !imgError) {
      if (project.imageFit === 'contain') {
        return (
          <div
            style={{ backgroundColor: project.imageBg ?? '#16115E' }}
            className="flex h-full w-full items-center justify-center p-4 sm:p-6"
          >
            <img
              src={project.image}
              alt={`${project.title} — ${project.disciplineLabel} showcase`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          </div>
        );
      }

      return (
        <img
          src={project.image}
          alt={`${project.title} — ${project.disciplineLabel} showcase`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      );
    }

    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#221C7F] p-6">
        <span className="font-mono text-xs text-[#B9B2DF] tabular-nums">
          {project.disciplineLabel} · {project.year}
        </span>
        <div>
          <p className="font-display text-2xl font-semibold text-[#FAF7F2]">{project.title}</p>
          <p className="mt-1 text-sm text-[#B9B2DF]">{project.subtitle}</p>
        </div>
      </div>
    );
  };

  return (
    <div className={`relative overflow-hidden bg-[#1A146B] ${className}`}>
      {renderVisual()}

      {/* Optional Swiss 12-Column Inspection Grid Overlay for Graphic Design */}
      {showSwissGrid && (
        <div
          className="pointer-events-none absolute inset-0 z-20 grid grid-cols-12 gap-2 px-4"
          aria-hidden="true"
        >
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="h-full border-x border-[#FFC85C]/35 bg-[#FFC85C]/[0.08]"
            />
          ))}
        </div>
      )}
    </div>
  );
}
