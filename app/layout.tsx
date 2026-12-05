import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SmoothScroll } from "@/components/lenis";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "@/components/providers";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nemoint",
  description: "Need more integer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} max-w-screen h-full antialiased`}
    >
      <body>
        <Suspense fallback="loading...">
          <Providers>
            <Navbar />
            <SmoothScroll>
              <TooltipProvider>
                <div className="min-h-[calc(100svh-6rem)] flex flex-col">
                  {children}
                </div>
              </TooltipProvider>
            </SmoothScroll>
            <Footer showJump={true} />
          </Providers>
        </Suspense>
      </body>
    </html>
  );
}
