import { AnimatePresence, motion } from 'motion/react';

export interface BackgroundSlide {
  src: string;
  label: string;
  alt: string;
}

export const BACKGROUND_SLIDES: BackgroundSlide[] = [
  {
    src: '/assets/aistudio/Untitled_8e9145e0.png',
    label: 'Minecraft-Style Sunset Scene',
    alt: '3D Minecraft-style character render looking into a sunset horizon',
  },
  {
    src: '/assets/aistudio/building_d465dc34.png',
    label: 'Isometric Low-Poly Building',
    alt: 'Isometric 3D low-poly architectural building render in warm sunlight',
  },
  {
    src: '/assets/aistudio/ftw_f93a47ee.png',
    label: '3D Prop Modeling Study',
    alt: '3D Blender clay render of stylized gears, hammer, crate, and props',
  },
];

interface BackgroundSlideshowProps {
  activeIndex: number;
}

export function BackgroundSlideshow({ activeIndex }: BackgroundSlideshowProps) {
  const activeSlide = BACKGROUND_SLIDES[activeIndex] ?? BACKGROUND_SLIDES[0];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#16115E]"
      aria-hidden="true"
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={activeSlide.src}
          src={activeSlide.src}
          alt={activeSlide.alt}
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.94, scale: 1.0 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        />
      </AnimatePresence>

      {/* Lighter uniform Deep Indigo veil so the 3D renders stay more visible */}
      <div className="absolute inset-0 bg-[#16115E]/28 md:bg-[#16115E]/38" />
    </div>
  );
}
