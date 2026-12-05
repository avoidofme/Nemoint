"use client";

import gsap from "gsap";

export const handleHashLinkScroll = (
  e: React.MouseEvent<HTMLAnchorElement>,
  targetId: string,
  offsetY: number = 80,
) => {
  e.preventDefault();

  gsap.to(window, {
    duration: 1,
    scrollTo: {
      y: targetId,
      offsetY,
      autoKill: true,
    },
    ease: "power3.inOut",
  });
};
