// Shared Framer Motion animation helpers with correct Easing types

const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

export const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: "-50px" } as const,
  transition:  { duration: 0.5, delay, ease: EASE },
});

export const fadeIn = (delay = 0) => ({
  initial:     { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport:    { once: true } as const,
  transition:  { duration: 0.45, delay },
});

export const slideVariants = {
  enter:  (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center:              { x: 0, opacity: 1 },
  exit:   (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export const slideTransition = { duration: 0.32, ease: EASE };
