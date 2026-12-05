"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpRight, BookOpenText, InfoIcon, MailIcon } from "lucide-react";
import Link from "next/link";
import { HashLink } from "@/components/hash-link";
import { Animations } from "@/components/animations/animations";

export default () => {
  return (
    <div className="flex-1 max-w-screen w-360 mx-auto flex flex-col">
      <Animations>
        {/** hero */}
        <div className="min-h-[calc(100svh-3rem)] flex flex-col items-center justify-center">
          <div className="w-full relative -top-24">
            <div className="leading-tight -space-y-4 text-center mb-4">
              <h1 className="hero-appear opacity-0 text-[6rem] font-bold tracking-wide">
                Nemoint
              </h1>
              <p className="hero-appear opacity-0 text-3xl font-bold">
                Need more integer.
              </p>
            </div>
            <div className="hero-appear opacity-0 flex gap-4 items-center justify-center *:w-32">
              <Button>
                <Link
                  className="font-bold flex items-center gap-2"
                  href="/home"
                >
                  Get started <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="outline">
                <HashLink
                  className="font-bold flex items-center gap-2"
                  targetId="#more"
                >
                  Get to know <BookOpenText />
                </HashLink>
              </Button>
            </div>
          </div>
        </div>
        {/** hero */}
      </Animations>
      {/** more info */}
      <div
        id="more"
        className="min-h-svh p-4 pt-24 flex flex-col items-start justify-start"
      >
        <div className="flex items-center justify-center gap-2 text-3xl font-bold tracking-tight mb-4">
          <InfoIcon /> <h2>What is Nemoint?</h2>
        </div>
        <p className="pl-4">
          Nemoint is my first project to make a real web, at this point when im
          writing this i learned many many things never before.
        </p>
        <h3 className="text-xl font-bold my-2">Why build this?</h3>
        <p className="pl-4">
          No reason, maybe because i wanna make something easy, but looks like
          it's only easy when i imagine it. Also i don't know if there is
          already one like this, so i guess i wanna make one.
        </p>
        <h3 className="text-xl font-bold my-2">What's the idea?</h3>
        <p className="pl-4">
          What's what? It's simple, you as user, pulls. basically gacha but you
          get numbers. That's it, maybe the addition is you can do arithmetic
          operations with them, you can also make posts or comment on other
          people posts, just that you can not put a number that not yet in your
          possession into post or comment.
        </p>
        <h3 className="text-xl font-bold my-2">What to do now?</h3>
        <p className="pl-4">
          That is something you decide, not mine. I can give you some clue and
          just that. Like scroll up or scroll down, but you might realize you
          can scroll up a bit to show the navigation bar then press the avatar
          or login icon.
        </p>

        <small className="mt-auto">
          why this site so empty. well sorry. i don't know what to put anymore.
        </small>
      </div>
      {/** more info */}
      {/** contact */}
      <div className="min-h-[calc(100svh-3rem)] p-4 flex flex-col items-center justify-center">
        <div className="relative -top-24">
          <div className="flex items-center justify-center gap-2 text-3xl font-bold tracking-tight">
            <InfoIcon /> <h2>Contact Me</h2>
          </div>
          <p className="mb-4">
            Whether if you have any question or just going to say hi
          </p>
          <div className="flex gap-2 items-center justify-center">
            <Button variant="outline">
              <Link href="https://discord.com/users/770495490860908596">
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="invert"
                >
                  <title>Discord</title>
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                </svg>
              </Link>
              <p>Discord</p>
            </Button>
            <Button variant="outline">
              <Link href="mailto:avom.valtz@gmail.com">
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="invert"
                >
                  <title>Gmail</title>
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
                </svg>
              </Link>
              <p>Gmail</p>
            </Button>
          </div>
        </div>
      </div>
      {/** more info */}
    </div>
  );
};
