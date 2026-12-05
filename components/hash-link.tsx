"use client";

import { handleHashLinkScroll } from "@/lib/handle-hash-link-scroll";
import Link from "next/link";

type PageProps = {
  children: React.ReactNode;
  targetId: string;
  className?: string;
  offset?: number;
};

export const HashLink = ({
  children,
  targetId,
  className = "",
  offset,
}: PageProps) => (
  <Link
    className={className}
    href={targetId}
    onClick={(e) => handleHashLinkScroll(e, targetId, offset)}
  >
    {children}
  </Link>
);
