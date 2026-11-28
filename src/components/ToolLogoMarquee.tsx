import type { ReactNode } from 'react';
import type { FilterDiscipline } from '../data/portfolioData';

interface ToolLogoItem {
  id: string;
  name: string;
  discipline: FilterDiscipline;
  renderIcon: () => ReactNode;
}

const TOOL_LOGOS: ToolLogoItem[] = [
  {
    id: 'figma',
    name: 'Figma',
    discipline: 'uiux',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M11.5 4H16v8h-4.5a4 4 0 1 1 0-8Z" fill="#F24E1E" />
        <path d="M16 4h4.5a4 4 0 1 1 0 8H16V4Z" fill="#FF7262" />
        <path d="M11.5 12H16v8h-4.5a4 4 0 1 1 0-8Z" fill="#A259FF" />
        <circle cx="20" cy="16" r="4" fill="#1ABCFE" />
        <path d="M11.5 20H16v4a4 4 0 1 1-4.5-4Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    discipline: 'graphic',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="6" fill="#001E36" stroke="#31A8FF" strokeWidth="1.5" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="#31A8FF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="13.5"
        >
          Ps
        </text>
      </svg>
    ),
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    discipline: 'graphic',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="6" fill="#330000" stroke="#FF9A00" strokeWidth="1.5" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="#FF9A00"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="13.5"
        >
          Ai
        </text>
      </svg>
    ),
  },
  {
    id: 'premiere',
    name: 'Premiere Pro',
    discipline: 'graphic',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="6" fill="#00005B" stroke="#9999FF" strokeWidth="1.5" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="#9999FF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="13.5"
        >
          Pr
        </text>
      </svg>
    ),
  },
  {
    id: 'davinci',
    name: 'DaVinci Resolve',
    discipline: 'graphic',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="9.5" r="5" fill="#2E86DE" />
        <circle cx="10.2" cy="20.5" r="5" fill="#26C281" />
        <circle cx="21.8" cy="20.5" r="5" fill="#FF5252" />
        <circle cx="16" cy="16.8" r="2.3" fill="#16115E" />
      </svg>
    ),
  },
  {
    id: 'unity',
    name: 'Unity 6',
    discipline: 'games',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          d="M16 4 26 9.8v11.6L16 27.2 6 21.4V9.8L16 4Z"
          fill="none"
          stroke="#FAF7F2"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M16 15.6 25.4 10.2M16 15.6 6.6 10.2M16 15.6v11"
          stroke="#FFC85C"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="16" cy="15.6" r="2.2" fill="#FFC85C" />
      </svg>
    ),
  },
  {
    id: 'unreal',
    name: 'Unreal Engine 5',
    discipline: 'games',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="12.5" fill="none" stroke="#EDF6F2" strokeWidth="1.9" />
        <path
          d="M11 11.5v7.2c0 2.3 1.4 3.6 3.4 3.6 1.2 0 2.3-.6 3.1-1.6v1.4h2.8V11.5h-2.8v6.8c-.6.8-1.3 1.3-2.1 1.3-.9 0-1.5-.6-1.5-1.7v-6.4H11Z"
          fill="#EDF6F2"
        />
      </svg>
    ),
  },
  {
    id: 'godot',
    name: 'Godot',
    discipline: 'games',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          d="M6.5 12.5 9 8l3.5 1.8L14 7h4l1.5 2.8L23 8l2.5 4.5v8.2c0 3.3-4.3 5.8-9.5 5.8s-9.5-2.5-9.5-5.8v-8.2Z"
          fill="#478CBF"
        />
        <circle cx="11.8" cy="16.2" r="2.3" fill="#FFFFFF" />
        <circle cx="20.2" cy="16.2" r="2.3" fill="#FFFFFF" />
        <circle cx="12.1" cy="16.2" r="1.1" fill="#16115E" />
        <circle cx="19.9" cy="16.2" r="1.1" fill="#16115E" />
        <path
          d="M9.5 21.5h3.2v1.8h6.6v-1.8h3.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'blender',
    name: 'Blender',
    discipline: 'renders',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          d="M14.5 7.5 23 13.5M6.5 14h10.5M9.5 23.5l6-5.2"
          stroke="#E87D0D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="19.5" cy="18.2" r="6.8" fill="none" stroke="#E87D0D" strokeWidth="3.1" />
        <circle cx="19.5" cy="18.2" r="3" fill="#265787" />
      </svg>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    discipline: 'games',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path
          d="M15.8 5c-4.3 0-4 1.9-4 1.9v2.8h4.2v.9H10.2S6 10.1 6 15.8s3.7 5.5 3.7 5.5h2.2v-2.7s-.1-3.6 3.5-3.6h5.4s3.2.1 3.2-3.1V8.4S24.5 5 15.8 5Z"
          fill="#3776AB"
        />
        <path
          d="M16.2 27c4.3 0 4-1.9 4-1.9v-2.8H16v-.9h5.8s4.2.5 4.2-5.2-3.7-5.5-3.7-5.5h-2.2v2.7s.1 3.6-3.5 3.6h-5.4s-3.2-.1-3.2 3.1v3.5S7.5 27 16.2 27Z"
          fill="#FFD43B"
        />
        <circle cx="13.4" cy="8.1" r="1.1" fill="#16115E" />
        <circle cx="18.6" cy="23.9" r="1.1" fill="#16115E" />
      </svg>
    ),
  },
  {
    id: 'c-lang',
    name: 'C',
    discipline: 'coding',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M16 3 27.5 9.5v13L16 29 4.5 22.5v-13L16 3Z" fill="#283593" stroke="#5C8DBC" strokeWidth="1.4" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="#EDF6F2"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="14.5"
        >
          C
        </text>
      </svg>
    ),
  },
  {
    id: 'csharp',
    name: 'C#',
    discipline: 'games',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M16 3 27.5 9.5v13L16 29 4.5 22.5v-13L16 3Z" fill="#68217A" stroke="#B77CC7" strokeWidth="1.4" />
        <text
          x="16"
          y="20.5"
          textAnchor="middle"
          fill="#EDF6F2"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="12.5"
        >
          C#
        </text>
      </svg>
    ),
  },
  {
    id: 'php',
    name: 'PHP',
    discipline: 'coding',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="13.5" ry="9" fill="#5D67A2" stroke="#A6B0E3" strokeWidth="1.3" />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontStyle="italic"
          fontSize="10.5"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    discipline: 'coding',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <ellipse cx="16" cy="8.5" rx="9.5" ry="3.6" fill="#00758F" stroke="#FAF7F2" strokeWidth="1.2" />
        <path
          d="M6.5 8.5v14.8c0 2 4.3 3.6 9.5 3.6s9.5-1.6 9.5-3.6V8.5"
          fill="#005A6E"
          stroke="#FAF7F2"
          strokeWidth="1.2"
        />
        <path d="M6.5 15.8c0 2 4.3 3.6 9.5 3.6s9.5-1.6 9.5-3.6" fill="none" stroke="#F29111" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'html5',
    name: 'HTML5',
    discipline: 'coding',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M5.5 4h21l-1.9 21.2L16 28l-8.6-2.8L5.5 4Z" fill="#E34F26" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="14"
        >
          5
        </text>
      </svg>
    ),
  },
  {
    id: 'css3',
    name: 'CSS3',
    discipline: 'coding',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" aria-hidden="true">
        <path d="M5.5 4h21l-1.9 21.2L16 28l-8.6-2.8L5.5 4Z" fill="#1572B6" />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="14"
        >
          3
        </text>
      </svg>
    ),
  },
];

interface ToolLogoMarqueeProps {
  onSelectDiscipline: (discipline: FilterDiscipline) => void;
}

export function ToolLogoMarquee({ onSelectDiscipline }: ToolLogoMarqueeProps) {
  return (
    <div className="relative mt-14 sm:mt-16 overflow-hidden" aria-label="Tools and technologies">
      <div className="animate-studio-reel py-2">
        {[0, 1].map((loop) => (
          <div
            key={loop}
            aria-hidden={loop === 1 ? true : undefined}
            className="flex items-center gap-4 pr-4"
          >
            {TOOL_LOGOS.map((tool) => (
              <button
                key={`${loop}-${tool.id}`}
                type="button"
                tabIndex={loop === 1 ? -1 : 0}
                onClick={() => onSelectDiscipline(tool.discipline)}
                className="group inline-flex items-center gap-3 bg-[#16115E]/78 px-5 py-3.5 backdrop-blur-md transition-colors hover:bg-[#3730AA]/85 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="transition-transform duration-200 group-hover:scale-110">
                  {tool.renderIcon()}
                </span>
                <span className="font-display text-sm font-semibold text-[#FAF7F2] transition-colors group-hover:text-[#FFC85C]">
                  {tool.name}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
