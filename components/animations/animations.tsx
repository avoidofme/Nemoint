"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

// to be rewritten

type PageProps = {
  children: React.ReactNode;
};

export const Animations = ({ children }: PageProps) => {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(
        ".hero-appear",
        {
          opacity: 0,
          y: 80,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.15,
        },
      );
    },
    { scope: container },
  );

  return <div ref={container}>{children}</div>;
};
