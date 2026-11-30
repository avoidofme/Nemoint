import { cacheLife } from "next/cache"

export const Footer = async () => {
  "use cache"
  cacheLife("days")
  const year = new Date().getFullYear()

  return (
  <footer className="h-12 flex px-4 py-2 text-xs items-center">
    <h1>@ {year} Nemoint. All rights reserved.</h1>
  </footer>
)}