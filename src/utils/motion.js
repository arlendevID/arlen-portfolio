export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const fadeRiseVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: MOTION_EASE,
    },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

export const viewportOnce = {
  once: true,
  amount: 'some',
};
