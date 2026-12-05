"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { UserAvatar } from "./auth/user/user-avatar";
import { LogInIcon } from "lucide-react";

export const Navbar = () => {
  const { data: session } = authClient.useSession();

  const navbar = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const el = navbar.current;

      if (currentY <= 48) {
        scrollY.current = 0;
        return;
      }

      if (currentY > scrollY.current) {
        el?.classList.add("-translate-y-12");
      } else if (currentY < scrollY.current) {
        el?.classList.remove("-translate-y-12");
      }

      scrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      ref={navbar}
      className="z-999 top-0 sticky h-12 flex px-4 py-2 bg-black/10 backdrop-blur-md items-center justify-between font-bold transition-transform duration-200"
    >
      <h1 className="text-lg">
        <a href="/">Nemoint</a>
      </h1>
      {!session ? (
        <Link href="/auth/sign-in">
          <LogInIcon />
        </Link>
      ) : (
        <Link href="/dashboard">
          <UserAvatar />
        </Link>
      )}
    </nav>
  );
};
