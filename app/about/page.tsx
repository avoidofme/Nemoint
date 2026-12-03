const AboutPage = () => (
  <div className="flex-1 flex flex-col text-center">
    <h1 className="mt-24 text-4xl font-bold tracking-tight">About Nemoint</h1>
    <p>need more integer.</p>
    <div className="flex-1 grid grid-cols-2 gap-4 mx-4">
      <div className="text-end flex flex-col justify-around">
        <span></span>
        <p>
          is a simple project of mine, to learn how to make real website, get to
          know my thing to make this: next js, postgres, drizzle, shadcn, better
          auth, better auth ui, gsap, lenis, tailwind, typescript, docker,
          docker compose, linux.
        </p>
      </div>
      <span></span>
      <span></span>
      <div className="text-start">
        <p>
          Nemoint itself is a simple game where user collect a number, make
          posts and comments, but you can only posts or comments number you
          already collected.
        </p>
      </div>
    </div>
  </div>
);

export default AboutPage;
