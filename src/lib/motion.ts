import type { Transition } from "motion/react";

export const snappy: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 35,
  mass: 0.8,
};

export const bouncy: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 18,
};

export const smooth: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 25,
};

export const outExpo = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1] as const,
};

export const inOutQuart = {
  duration: 0.7,
  ease: [0.76, 0, 0.24, 1] as const,
};

export const outQuart = {
  duration: 0.6,
  ease: [0.25, 1, 0.5, 1] as const,
};

export const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export const scalePress = {
  whileTap: { scale: 0.94 },
  transition: { duration: 0.08 },
};
