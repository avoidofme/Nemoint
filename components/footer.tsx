import { cacheLife } from "next/cache";
import { HashLink } from "./hash-link";

type PageProps = {
  showJump: boolean;
};

export const Footer = async ({ showJump }: PageProps) => {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="h-12 flex items-center justify-between px-4 py-2 text-xs">
      <h1>@ {year} Nemoint by avoidofme. All rights reserved.</h1>
      {showJump && (
        <HashLink targetId="0" offset={0}>
          jump to top
        </HashLink>
      )}
    </footer>
  );
};
