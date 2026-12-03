import { authClient } from "@/lib/auth-client";

export const Navbar = () => {
  const session = authClient.getSession();

  return (
    <nav className="h-12 flex px-4 py-2 items-center justify-between font-bold">
      <h1 className="text-lg">
        <a href="/">Nemoint</a>
      </h1>
      <div className="flex gap-4">
        <a href="/about">about</a>
        {!session ? (
          <a href="/sign-in">login</a>
        ) : (
          <a href="/dashboard">dashboard</a>
        )}
      </div>
    </nav>
  );
};
