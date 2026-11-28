import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Grid3X3,
  Image as ImageIcon,
  Maximize2,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface InteractiveDemoProps {
  project: PortfolioProject;
  onNotify: (msg: string) => void;
  onSetBackdrop?: (index: number) => void;
  activeBackdropIndex?: number;
}

function GraphicInspector({ project, onNotify }: InteractiveDemoProps) {
  const [showGrid, setShowGrid] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const details = project.graphicDetails;
  if (!details) return null;

  const pages = details.pages ?? [];
  const hasPages = pages.length > 0;
  const activePage = hasPages ? pages[pageIdx] ?? pages[0] : null;

  const handlePrevPage = () => {
    if (!hasPages) return;
    setPageIdx((prev) => (prev - 1 + pages.length) % pages.length);
  };

  const handleNextPage = () => {
    if (!hasPages) return;
    setPageIdx((prev) => (prev + 1) % pages.length);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-base font-semibold text-[#FAF7F2]">
          {hasPages ? 'Pages & Spreads' : 'Artwork Preview'}
        </h4>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showGrid
                ? 'bg-[#FFC85C] text-[#16115E]'
                : 'bg-[#221C7F] text-[#FFC85C] hover:bg-[#3730AA]'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            {showGrid ? 'Hide Grid' : '12-Col Grid'}
          </button>

          {details.pdfUrl && (
            <>
              <a
                href={details.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#221C7F] px-3 py-1.5 text-xs font-medium text-[#FFC85C] transition-colors hover:bg-[#3730AA] whitespace-nowrap shrink-0"
              >
                Open PDF
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={details.pdfUrl}
                download={details.pdfDownloadName ?? true}
                onClick={() =>
                  onNotify(`Downloading ${details.pdfDownloadName ?? `${project.title}.pdf`}`)
                }
                className="inline-flex items-center gap-1.5 bg-[#FFC85C] px-3 py-1.5 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </>
          )}
        </div>
      </div>

      {/* Multi-Page Spread Flipbook or Single Artwork */}
      {activePage ? (
        <div className="space-y-3">
          <div className="relative overflow-hidden bg-[#100C47]">
            <div className="relative aspect-[16/10] w-full flex items-center justify-center p-2 sm:p-3">
              <img
                src={activePage.src}
                alt={`${project.title} — ${activePage.label}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />

              {showGrid && (
                <div
                  className="pointer-events-none absolute inset-0 z-20 grid grid-cols-12 gap-2 px-4"
                  aria-hidden="true"
                >
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-full border-x border-[#FFC85C]/40 bg-[#FFC85C]/[0.09]"
                    />
                  ))}
                </div>
              )}

              {/* Subtle Overlay Prev/Next Controls */}
              {pages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    aria-label="Previous spread"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-30 inline-flex h-9 w-9 items-center justify-center bg-[#16115E]/85 text-[#FFC85C] backdrop-blur-md transition-colors hover:bg-[#3730AA] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPage}
                    aria-label="Next spread"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-30 inline-flex h-9 w-9 items-center justify-center bg-[#16115E]/85 text-[#FFC85C] backdrop-blur-md transition-colors hover:bg-[#3730AA] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            {/* Active Spread Caption Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#16115E] px-4 py-2.5 text-xs">
              <div className="min-w-0">
                <span className="font-medium text-[#FFC85C]">{activePage.label}</span>
                <span className="mx-2 text-[#FF653F]" aria-hidden="true">·</span>
                <span className="text-[#C4BEE6]">{activePage.caption}</span>
              </div>
              <span className="font-mono text-[11px] text-[#A69ED6] tabular-nums shrink-0">
                {pageIdx + 1} / {pages.length}
              </span>
            </div>
          </div>

          {/* Clickable Spread Thumbnail Rail */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {pages.map((page, idx) => {
              const isSelected = idx === pageIdx;
              return (
                <button
                  key={page.src}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  aria-label={`Jump to ${page.label}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`group relative shrink-0 overflow-hidden transition-all cursor-pointer ${
                    isSelected
                      ? 'opacity-100'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={page.src}
                    alt={page.label}
                    referrerPolicy="no-referrer"
                    className="h-14 w-22 object-cover bg-[#100C47]"
                  />
                  <span
                    className={`block px-1.5 py-0.5 text-center font-mono text-[10px] tabular-nums ${
                      isSelected
                        ? 'bg-[#FFC85C] font-semibold text-[#16115E]'
                        : 'bg-[#16115E]/90 text-[#FFC85C]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <ProjectArtwork
          project={project}
          showSwissGrid={showGrid}
          className="aspect-[16/9] w-full"
        />
      )}
    </div>
  );
}

function UiUxPreview({ project }: InteractiveDemoProps) {
  const details = project.uiuxDetails;
  const [activeIdx, setActiveIdx] = useState(0);

  if (!details) return null;
  const activeScreen = details.screens[activeIdx] ?? details.screens[0];

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-display text-base font-semibold text-[#FAF7F2]">Key Screens</h4>

        <div className="inline-flex items-center gap-1 bg-[#16115E] p-1">
          {details.screens.map((screen, idx) => (
            <button
              key={screen.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeIdx === idx
                  ? 'bg-[#FFC85C] text-[#16115E]'
                  : 'text-[#B9B2DF] hover:text-[#FAF7F2]'
              }`}
            >
              {screen.viewport === 'desktop' ? (
                <Monitor className="h-3.5 w-3.5" />
              ) : (
                <Smartphone className="h-3.5 w-3.5" />
              )}
              {screen.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#16115E] p-5">
        <p className="text-sm leading-relaxed text-[#E6E2F5]">{activeScreen.summary}</p>
      </div>
    </div>
  );
}

function SpaceWarsDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const keysRef = useRef<Record<string, boolean>>({});
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 280,
    y: 230,
    active: false,
  });
  const shootRequestRef = useRef(false);
  const runIdRef = useRef(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
      if (e.key === ' ') {
        e.preventDefault();
        shootRequestRef.current = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    if (status !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 560;
    const height = 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const ship = { x: width / 2, y: height - 42 };
    const lasers: { x: number; y: number }[] = [];
    const aliens: { x: number; y: number; vx: number; vy: number }[] = [];
    let currentScore = 0;
    let frame = 0;
    let lastShotFrame = -20;
    let rafId = 0;

    const spawnAlien = () => {
      aliens.push({
        x: 34 + Math.random() * (width - 68),
        y: -16,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 0.9 + Math.random() * 0.75 + Math.min(currentScore * 0.03, 1.2),
      });
    };

    for (let i = 0; i < 4; i++) spawnAlien();

    const step = () => {
      frame += 1;
      const keys = keysRef.current;
      const speed = 4.2;

      if (keys['arrowleft'] || keys['a']) {
        ship.x -= speed;
        pointerRef.current.active = false;
      }
      if (keys['arrowright'] || keys['d']) {
        ship.x += speed;
        pointerRef.current.active = false;
      }
      if (keys['arrowup'] || keys['w']) {
        ship.y -= speed;
        pointerRef.current.active = false;
      }
      if (keys['arrowdown'] || keys['s']) {
        ship.y += speed;
        pointerRef.current.active = false;
      }

      if (pointerRef.current.active) {
        ship.x += (pointerRef.current.x - ship.x) * 0.14;
        ship.y += (pointerRef.current.y - ship.y) * 0.14;
      }

      ship.x = Math.max(18, Math.min(width - 18, ship.x));
      ship.y = Math.max(24, Math.min(height - 20, ship.y));

      if (shootRequestRef.current && frame - lastShotFrame >= 9) {
        lasers.push({ x: ship.x, y: ship.y - 14 });
        lastShotFrame = frame;
        shootRequestRef.current = false;
      }

      if (frame % 46 === 0 && aliens.length < 9) {
        spawnAlien();
      }

      for (let i = lasers.length - 1; i >= 0; i--) {
        lasers[i].y -= 7.2;
        if (lasers[i].y < -12) lasers.splice(i, 1);
      }

      for (let i = aliens.length - 1; i >= 0; i--) {
        const a = aliens[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 20 || a.x > width - 20) a.vx *= -1;

        let destroyed = false;
        for (let j = lasers.length - 1; j >= 0; j--) {
          if (Math.hypot(lasers[j].x - a.x, lasers[j].y - a.y) < 16) {
            lasers.splice(j, 1);
            aliens.splice(i, 1);
            currentScore += 10;
            setScore(currentScore);
            setBestScore((prev) => Math.max(prev, currentScore));
            destroyed = true;
            break;
          }
        }
        if (destroyed) continue;

        if (Math.hypot(ship.x - a.x, ship.y - a.y) < 18) {
          setStatus('gameover');
          return;
        }
        if (a.y > height + 20) {
          aliens.splice(i, 1);
        }
      }

      // Midnight navy starfield
      ctx.fillStyle = '#100C47';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(255, 200, 92, 0.22)';
      for (let s = 0; s < 24; s++) {
        const sx = (s * 83) % width;
        const sy = (s * 47 + frame * 0.6) % height;
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }

      // Glacier mint lasers
      ctx.fillStyle = '#FFC85C';
      for (const l of lasers) {
        ctx.fillRect(l.x - 1.5, l.y - 8, 3, 12);
      }

      // Nordic slate alien ships
      for (const a of aliens) {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.lineTo(-12, -5);
        ctx.lineTo(-5, -9);
        ctx.lineTo(5, -9);
        ctx.lineTo(12, -5);
        ctx.closePath();
        ctx.fillStyle = '#2D269C';
        ctx.fill();
        ctx.strokeStyle = '#FF653F';
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.fillStyle = '#FFC85C';
        ctx.fillRect(-3, -3, 6, 3);
        ctx.restore();
      }

      // Player ship
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(-11, 10);
      ctx.lineTo(0, 5);
      ctx.lineTo(11, 10);
      ctx.closePath();
      ctx.fillStyle = '#FAF7F2';
      ctx.fill();
      ctx.strokeStyle = '#FFC85C';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [status, runIdRef.current]);

  const startRun = () => {
    setScore(0);
    runIdRef.current += 1;
    setStatus('playing');
  };

  const updatePointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current = {
      x: ((clientX - rect.left) / rect.width) * 560,
      y: ((clientY - rect.top) / rect.height) * 280,
      active: true,
    };
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#B9B2DF]">
        <span>Space Wars Preview — 4-way movement (WASD/Arrows or pointer) &amp; click/Space to shoot</span>
        <div className="flex items-center gap-4 font-mono tabular-nums">
          <span className="text-[#FAF7F2]">Score: {score}</span>
          <span className="text-[#FFC85C]">Best: {bestScore}</span>
        </div>
      </div>
      <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#100C47]">
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
          onMouseDown={() => {
            shootRequestRef.current = true;
          }}
          onTouchStart={(e) => {
            const t = e.touches[0];
            if (t) updatePointer(t.clientX, t.clientY);
            shootRequestRef.current = true;
          }}
          onTouchMove={(e) => {
            const t = e.touches[0];
            if (t) updatePointer(t.clientX, t.clientY);
          }}
          className="h-full w-full cursor-crosshair touch-none"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#16115E]/80 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-lg font-semibold text-[#FAF7F2]">
              {status === 'gameover' ? `Ship Destroyed — Score ${score}` : 'Space Wars Live Preview'}
            </p>
            <p className="mt-1 max-w-sm text-xs text-[#C4BEE6]">
              Move in 4 directions with WASD, Arrow keys, or pointer, and press Space or click to fire lasers at alien ships.
            </p>
            <button
              type="button"
              onClick={startRun}
              className="mt-4 inline-flex items-center gap-2 bg-[#FFC85C] px-4 py-2 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] cursor-pointer"
            >
              {status === 'gameover' ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Play Again
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Launch Space Wars
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function RocketShipDemo() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [seconds, setSeconds] = useState(0);
  const [bestSeconds, setBestSeconds] = useState(0);
  const waypointRef = useRef({ x: 280, y: 140 });
  const runIdRef = useRef(0);

  useEffect(() => {
    if (status !== 'playing') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 560;
    const height = 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const ship = { x: 280, y: 140, vx: 0, vy: 0, angle: 0 };
    const trail: { x: number; y: number }[] = [];
    const startTime = performance.now();

    const createMeteor = () => {
      const fromLeft = Math.random() > 0.5;
      return {
        x: fromLeft ? -22 : width + 22,
        y: 22 + Math.random() * (height - 44),
        vx: (fromLeft ? 1 : -1) * (1.3 + Math.random() * 1.5),
        vy: (Math.random() - 0.5) * 1.3,
        r: 10 + Math.random() * 7,
        rot: Math.random() * Math.PI,
      };
    };

    const meteors = Array.from({ length: 6 }, createMeteor);
    let rafId = 0;
    let lastAddedSec = 0;

    const step = () => {
      const elapsed = Math.floor((performance.now() - startTime) / 100) / 10;
      setSeconds(elapsed);
      setBestSeconds((prev) => Math.max(prev, elapsed));

      if (Math.floor(elapsed) >= lastAddedSec + 5 && meteors.length < 12) {
        lastAddedSec = Math.floor(elapsed);
        meteors.push(createMeteor());
      }

      const dx = waypointRef.current.x - ship.x;
      const dy = waypointRef.current.y - ship.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 2) {
        ship.vx = ship.vx * 0.86 + (dx / dist) * Math.min(dist * 0.08, 0.72);
        ship.vy = ship.vy * 0.86 + (dy / dist) * Math.min(dist * 0.08, 0.72);
      } else {
        ship.vx *= 0.85;
        ship.vy *= 0.85;
      }

      ship.x = Math.max(14, Math.min(width - 14, ship.x + ship.vx));
      ship.y = Math.max(14, Math.min(height - 14, ship.y + ship.vy));
      if (Math.hypot(ship.vx, ship.vy) > 0.2) {
        ship.angle = Math.atan2(ship.vy, ship.vx);
      }

      trail.push({ x: ship.x, y: ship.y });
      if (trail.length > 18) trail.shift();

      for (const m of meteors) {
        m.x += m.vx;
        m.y += m.vy;
        m.rot += 0.03;
        if (m.x < -30) m.x = width + 28;
        if (m.x > width + 30) m.x = -28;
        if (m.y < -20) m.y = height + 18;
        if (m.y > height + 20) m.y = -18;

        if (Math.hypot(ship.x - m.x, ship.y - m.y) < m.r + 8) {
          setStatus('gameover');
          return;
        }
      }

      ctx.fillStyle = '#100C47';
      ctx.fillRect(0, 0, width, height);

      // Click waypoint ring
      ctx.beginPath();
      ctx.arc(waypointRef.current.x, waypointRef.current.y, 10, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 200, 92, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Thruster trail
      if (trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.strokeStyle = 'rgba(255, 101, 63, 0.7)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Meteors
      for (const m of meteors) {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const rx = Math.cos(a) * m.r;
          const ry = Math.sin(a) * m.r;
          if (i === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fillStyle = '#2D269C';
        ctx.fill();
        ctx.strokeStyle = '#FF653F';
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.restore();
      }

      // Rocket ship
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.rotate(ship.angle);
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(-9, -7);
      ctx.lineTo(-5, 0);
      ctx.lineTo(-9, 7);
      ctx.closePath();
      ctx.fillStyle = '#FAF7F2';
      ctx.fill();
      ctx.strokeStyle = '#FFC85C';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [status, runIdRef.current]);

  const startRun = () => {
    setSeconds(0);
    waypointRef.current = { x: 280, y: 140 };
    runIdRef.current += 1;
    setStatus('playing');
  };

  const setWaypoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    waypointRef.current = {
      x: ((clientX - rect.left) / rect.width) * 560,
      y: ((clientY - rect.top) / rect.height) * 280,
    };
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#B9B2DF]">
        <span>Rocket Ship Preview — Click anywhere to steer &amp; dodge incoming meteors</span>
        <div className="flex items-center gap-4 font-mono tabular-nums">
          <span className="text-[#FAF7F2]">Survived: {seconds.toFixed(1)}s</span>
          <span className="text-[#FFC85C]">Best: {bestSeconds.toFixed(1)}s</span>
        </div>
      </div>
      <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#100C47]">
        <canvas
          ref={canvasRef}
          onMouseDown={(e) => setWaypoint(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            const t = e.touches[0];
            if (t) setWaypoint(t.clientX, t.clientY);
          }}
          className="h-full w-full cursor-crosshair touch-none"
        />

        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#16115E]/80 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-lg font-semibold text-[#FAF7F2]">
              {status === 'gameover'
                ? `Impact — Survived ${seconds.toFixed(1)}s`
                : 'Rocket Ship Survival Preview'}
            </p>
            <p className="mt-1 max-w-sm text-xs text-[#C4BEE6]">
              Click or tap anywhere inside the arena to navigate your rocket and evade drifting meteor fields.
            </p>
            <button
              type="button"
              onClick={startRun}
              className="mt-4 inline-flex items-center gap-2 bg-[#FFC85C] px-4 py-2 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] cursor-pointer"
            >
              {status === 'gameover' ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Try Again
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Launch Rocket Ship
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ItchEmbedPlayer({
  title,
  embedUrl,
  embedWidth = 1080,
  embedHeight = 720,
  itchUrl,
}: {
  title: string;
  embedUrl: string;
  embedWidth?: number;
  embedHeight?: number;
  itchUrl?: string;
}) {
  const inlineStageRef = useRef<HTMLDivElement | null>(null);
  const theaterStageRef = useRef<HTMLDivElement | null>(null);
  const [inlineScale, setInlineScale] = useState(0.6);
  const [theaterScale, setTheaterScale] = useState(1);
  const [isTheater, setIsTheater] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const el = inlineStageRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setInlineScale(w / embedWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [embedWidth, isTheater]);

  useEffect(() => {
    if (!isTheater) return;
    const el = theaterStageRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setTheaterScale(Math.min(1, w / embedWidth));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [embedWidth, isTheater]);

  useEffect(() => {
    if (!isTheater) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsTheater(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isTheater]);

  const aspectRatio = `${embedWidth} / ${embedHeight}`;

  return (
    <div className="space-y-3">
      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[#B9B2DF]">
          Click <strong className="font-medium text-[#FFC85C]">Run game</strong> below to play the live Unity WebGL build
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 bg-[#221C7F] px-3 py-1.5 text-xs font-medium text-[#FFC85C] transition-colors hover:bg-[#3730AA] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reload
          </button>
          <button
            type="button"
            onClick={() => setIsTheater(true)}
            className="inline-flex items-center gap-1.5 bg-[#FFC85C] px-3 py-1.5 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Theater View
          </button>
          {itchUrl && (
            <a
              href={itchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#221C7F] px-3 py-1.5 text-xs font-medium text-[#FFC85C] transition-colors hover:bg-[#3730AA] whitespace-nowrap shrink-0"
            >
              itch.io
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Inline Scaled Unity WebGL Frame */}
      {!isTheater ? (
        <div
          ref={inlineStageRef}
          style={{ aspectRatio }}
          className="relative w-full overflow-hidden bg-[#16115E] shadow-inner"
        >
          <iframe
            key={`inline-${reloadKey}`}
            src={embedUrl}
            title={`${title} — Playable Unity WebGL Game`}
            width={embedWidth}
            height={embedHeight}
            allowFullScreen
            allow="autoplay; fullscreen *; gamepad; gyroscope; accelerometer; web-share"
            scrolling="no"
            style={{
              width: `${embedWidth}px`,
              height: `${embedHeight}px`,
              transform: `scale(${inlineScale})`,
              transformOrigin: 'top left',
              border: 0,
            }}
            className="block bg-[#16115E]"
          />
        </div>
      ) : (
        <div
          style={{ aspectRatio }}
          className="flex w-full flex-col items-center justify-center gap-3 bg-[#100C47] p-6 text-center"
        >
          <p className="font-display text-base font-semibold text-[#FAF7F2]">
            Playing in Theater View
          </p>
          <button
            type="button"
            onClick={() => setIsTheater(false)}
            className="inline-flex items-center gap-1.5 bg-[#221C7F] px-4 py-2 text-xs font-medium text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
          >
            Return to Inline Player
          </button>
        </div>
      )}

      {/* Expanded Native 1080x720 Theater Modal (portaled to body so it covers the full viewport) */}
      {isTheater &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0C0938]/92 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} Theater Player`}
            onClick={() => setIsTheater(false)}
          >
            <div
              className="flex w-full max-w-[1128px] flex-col overflow-hidden bg-[#16115E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 bg-[#221C7F] px-5 py-3.5">
                <div className="min-w-0">
                  <h5 className="truncate font-display text-base font-semibold text-[#FAF7F2]">
                    {title}
                  </h5>
                  <p className="text-xs text-[#B9B2DF]">
                    Official DiskoDev Unity WebGL Build · {embedWidth}×{embedHeight}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setReloadKey((k) => k + 1)}
                    className="inline-flex items-center gap-1.5 bg-[#16115E] px-3 py-1.5 text-xs font-medium text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reload
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsTheater(false)}
                    aria-label="Close Theater View"
                    className="inline-flex h-8 w-8 items-center justify-center bg-[#16115E] text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="p-3 sm:p-5 bg-[#100C47] flex items-center justify-center">
                <div
                  ref={theaterStageRef}
                  style={{ maxWidth: `${embedWidth}px`, aspectRatio }}
                  className="relative w-full overflow-hidden bg-[#16115E]"
                >
                  <iframe
                    key={`theater-${reloadKey}`}
                    src={embedUrl}
                    title={`${title} — Theater Unity WebGL Game`}
                    width={embedWidth}
                    height={embedHeight}
                    allowFullScreen
                    allow="autoplay; fullscreen *; gamepad; gyroscope; accelerometer; web-share"
                    scrolling="no"
                    style={{
                      width: `${embedWidth}px`,
                      height: `${embedHeight}px`,
                      transform: `scale(${theaterScale})`,
                      transformOrigin: 'top left',
                      border: 0,
                    }}
                    className="block bg-[#16115E]"
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

function GameShowcase({ project }: InteractiveDemoProps) {
  const details = project.gameDetails;
  const [lightboxShot, setLightboxShot] = useState<{ src: string; caption: string } | null>(null);
  if (!details) return null;

  const isEmbedded = Boolean(details.embedUrl);
  const screenshots = details.screenshots ?? [];

  return (
    <div className="space-y-6 pt-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-base font-semibold text-[#FAF7F2]">
          {isEmbedded ? 'Playable Unity WebGL Build' : 'Playable Interactive Preview'}
        </h4>
        <span className="font-mono text-xs text-[#B9B2DF]">
          {details.engine} · {details.platform}
        </span>
      </div>

      {details.embedUrl ? (
        <ItchEmbedPlayer
          title={project.title}
          embedUrl={details.embedUrl}
          embedWidth={details.embedWidth}
          embedHeight={details.embedHeight}
          itchUrl={details.itchUrl}
        />
      ) : details.demoType === 'spacewars' ? (
        <SpaceWarsDemo />
      ) : (
        <RocketShipDemo />
      )}

      {screenshots.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-[#B9B2DF]">
              Gameplay Screenshots — Click to enlarge
            </p>
            <span className="font-mono text-[11px] text-[#A69ED6] tabular-nums">
              {screenshots.length} Captures
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {screenshots.map((shot) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setLightboxShot(shot)}
                className="group overflow-hidden bg-[#13071a] text-left cursor-pointer"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#13071a]">
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="bg-[#16115E] px-3 py-2 text-xs text-[#C4BEE6] group-hover:bg-[#221C7F] group-hover:text-[#FAF7F2] transition-colors">
                  {shot.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-[#16115E]/70 px-4 py-3 text-xs text-[#B9B2DF]">
        <span className="font-medium text-[#FFC85C]">Controls:</span>{' '}
        {details.controls.join(' · ')}
      </div>

      {lightboxShot &&
        createPortal(
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0C0938]/92 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxShot.caption}
            onClick={() => setLightboxShot(null)}
          >
            <div
              className="w-full max-w-4xl overflow-hidden bg-[#16115E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 bg-[#221C7F] px-5 py-3">
                <p className="truncate text-xs sm:text-sm font-medium text-[#FAF7F2]">
                  {lightboxShot.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxShot(null)}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#16115E] text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-[#13071a] p-3 sm:p-4">
                <img
                  src={lightboxShot.src}
                  alt={lightboxShot.caption}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

function CodeExplorer({ project, onNotify }: InteractiveDemoProps) {
  const details = project.codingDetails;
  const [activeFileIdx, setActiveFileIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shotIdx, setShotIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!details) return null;
  const activeFile = details.files[activeFileIdx] ?? details.files[0];
  const screenshots = details.screenshots ?? [];
  const activeShot = screenshots.length > 0 ? screenshots[shotIdx] ?? screenshots[0] : null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeFile.code).catch(() => {});
    setCopied(true);
    onNotify(`Copied ${activeFile.filename}`);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handlePrevShot = () => {
    if (screenshots.length < 2) return;
    setShotIdx((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const handleNextShot = () => {
    if (screenshots.length < 2) return;
    setShotIdx((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Application Screenshots Walkthrough */}
      {activeShot && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-base font-semibold text-[#FAF7F2]">
              Application Screenshots
            </h4>
            <span className="font-mono text-xs text-[#B9B2DF] tabular-nums">
              {shotIdx + 1} / {screenshots.length} · Click image to enlarge
            </span>
          </div>

          <div className="relative overflow-hidden bg-[#100C47]">
            <div className="relative aspect-[16/9] w-full flex items-center justify-center p-2 sm:p-3">
              <img
                src={activeShot.src}
                alt={`${project.title} — ${activeShot.label}`}
                referrerPolicy="no-referrer"
                onClick={() => setLightboxOpen(true)}
                className="h-full w-full object-contain cursor-zoom-in"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevShot}
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-9 w-9 items-center justify-center bg-[#16115E]/85 text-[#FFC85C] backdrop-blur-md transition-colors hover:bg-[#3730AA] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextShot}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-9 w-9 items-center justify-center bg-[#16115E]/85 text-[#FFC85C] backdrop-blur-md transition-colors hover:bg-[#3730AA] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#16115E] px-4 py-2.5 text-xs">
              <div className="min-w-0">
                <span className="font-medium text-[#FFC85C]">{activeShot.label}</span>
                <span className="mx-2 text-[#FF653F]" aria-hidden="true">·</span>
                <span className="text-[#C4BEE6]">{activeShot.caption}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1 font-medium text-[#FFC85C] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Enlarge
              </button>
            </div>
          </div>

          {/* Clickable Thumbnail Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {screenshots.map((shot, idx) => {
              const isSelected = idx === shotIdx;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setShotIdx(idx)}
                  aria-label={`View ${shot.label}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`shrink-0 overflow-hidden transition-all cursor-pointer ${
                    isSelected
                      ? 'opacity-100'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={shot.src}
                    alt={shot.label}
                    referrerPolicy="no-referrer"
                    className="h-12 w-22 object-cover bg-[#100C47]"
                  />
                  <span
                    className={`block max-w-22 truncate px-1.5 py-0.5 text-center font-mono text-[10px] ${
                      isSelected
                        ? 'bg-[#FFC85C] font-semibold text-[#16115E]'
                        : 'bg-[#16115E]/95 text-[#FFC85C]'
                    }`}
                  >
                    {shot.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive File Viewer */}
      <div className="space-y-3 pt-2">
        <h4 className="font-display text-base font-semibold text-[#FAF7F2]">Code Highlights</h4>
        <div className="overflow-hidden bg-[#100C47]">
          <div className="flex items-center justify-between bg-[#16115E] px-3 py-2">
            <div className="flex items-center gap-1 overflow-x-auto">
              {details.files.map((file, idx) => (
                <button
                  key={file.filename}
                  type="button"
                  onClick={() => setActiveFileIdx(idx)}
                  className={`px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFileIdx === idx
                      ? 'bg-[#3730AA] text-[#FFC85C]'
                      : 'text-[#B9B2DF] hover:text-[#FAF7F2]'
                  }`}
                >
                  {file.filename}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#B9B2DF] transition-colors hover:bg-[#3730AA]/70 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#FFC85C]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#E6E2F5]">
            <code>{activeFile.code}</code>
          </pre>
        </div>
      </div>

      {/* Portaled Fullscreen Screenshot Lightbox */}
      {lightboxOpen &&
        activeShot &&
        createPortal(
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0C0938]/92 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeShot.label}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="w-full max-w-5xl overflow-hidden bg-[#16115E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 bg-[#221C7F] px-5 py-3">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[#FAF7F2]">
                    {activeShot.label}
                  </p>
                  <p className="truncate text-xs text-[#B9B2DF]">{activeShot.caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {screenshots.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevShot}
                        aria-label="Previous screenshot"
                        className="inline-flex h-8 w-8 items-center justify-center bg-[#16115E] text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextShot}
                        aria-label="Next screenshot"
                        className="inline-flex h-8 w-8 items-center justify-center bg-[#16115E] text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close screenshot preview"
                    className="inline-flex h-8 w-8 items-center justify-center bg-[#16115E] text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="bg-[#100C47] p-3 sm:p-5">
                <img
                  src={activeShot.src}
                  alt={activeShot.label}
                  referrerPolicy="no-referrer"
                  className="max-h-[76vh] w-full object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

function RenderInspector({
  project,
  onNotify,
  onSetBackdrop,
  activeBackdropIndex,
}: InteractiveDemoProps) {
  const details = project.renderDetails;
  const [showThirds, setShowThirds] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxOpen]);

  if (!details || !project.image) return null;

  const isCurrentBackdrop = activeBackdropIndex === details.backdropIndex;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-[#B9B2DF] tabular-nums">
          {details.software} · {details.resolution}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowThirds((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showThirds
                ? 'bg-[#FFC85C] text-[#16115E]'
                : 'bg-[#221C7F] text-[#FFC85C] hover:bg-[#3730AA]'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            {showThirds ? 'Hide Grid' : 'Thirds Grid'}
          </button>

          {onSetBackdrop && (
            <button
              type="button"
              onClick={() => {
                onSetBackdrop(details.backdropIndex);
                onNotify(`Site backdrop set to ${project.title}`);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrentBackdrop
                  ? 'bg-[#3730AA] text-[#FAF7F2]'
                  : 'bg-[#221C7F] text-[#FFC85C] hover:bg-[#3730AA]'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              {isCurrentBackdrop ? 'Active Backdrop' : 'Use as Backdrop'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 bg-[#FFC85C] px-3 py-1.5 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Fullscreen
          </button>
        </div>
      </div>

      {/* High-Resolution Render Stage */}
      <div className="relative overflow-hidden bg-[#100C47]">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} — 3D Render`}
            referrerPolicy="no-referrer"
            onClick={() => setLightboxOpen(true)}
            className="h-full w-full object-cover cursor-zoom-in"
          />

          {showThirds && (
            <div
              className="pointer-events-none absolute inset-0 z-10 grid grid-cols-3 grid-rows-3"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }).map((_, idx) => (
                <div key={idx} className="border border-[#FFC85C]/35" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Portaled Fullscreen Render Lightbox */}
      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0C0938]/94 p-4 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Fullscreen Render`}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="w-full max-w-6xl overflow-hidden bg-[#16115E] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 bg-[#221C7F] px-5 py-3">
                <p className="truncate font-display text-sm sm:text-base font-semibold text-[#FAF7F2]">
                  {project.title}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close fullscreen render"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#16115E] text-[#FFC85C] hover:bg-[#3730AA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-[#100C47] p-3 sm:p-5">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] w-full object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export function DisciplineInteractiveModule({
  project,
  onNotify,
  onSetBackdrop,
  activeBackdropIndex,
}: InteractiveDemoProps) {
  if (project.discipline === 'graphic') {
    return <GraphicInspector project={project} onNotify={onNotify} />;
  }
  if (project.discipline === 'uiux') {
    return <UiUxPreview project={project} onNotify={onNotify} />;
  }
  if (project.discipline === 'games') {
    return <GameShowcase project={project} onNotify={onNotify} />;
  }
  if (project.discipline === 'renders') {
    return (
      <RenderInspector
        project={project}
        onNotify={onNotify}
        onSetBackdrop={onSetBackdrop}
        activeBackdropIndex={activeBackdropIndex}
      />
    );
  }
  return <CodeExplorer project={project} onNotify={onNotify} />;
}
