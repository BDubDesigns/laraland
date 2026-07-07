import Link from "next/link";

type Game = {
  slug: string;
  name: string;
  emoji: string;
  color: string;
  blurb: string;
};

const GAMES: Game[] = [
  {
    slug: "catch",
    name: "Catch!",
    emoji: "🧺",
    color: "bg-ll-candy",
    blurb: "Swipe the basket to catch the falling friends",
  },
  {
    slug: "pop",
    name: "Pop!",
    emoji: "🎈",
    color: "bg-ll-grape",
    blurb: "Poke the floaty balloons to pop them",
  },
  {
    slug: "sort",
    name: "Sort!",
    emoji: "🧩",
    color: "bg-ll-sun",
    blurb: "Drag the shapes into their matching homes",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center px-5 pb-12 pt-8">
      <div className="mb-2 text-6xl">🌈</div>
      <h1 className="text-center text-5xl font-extrabold text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.12)]">
        LaraLand
      </h1>
      <p className="mb-8 mt-2 text-center text-lg font-semibold text-slate-700">
        Pick a game, little one! 👇
      </p>

      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        {GAMES.map((g) => (
          <Link
            key={g.slug}
            href={`/games/${g.slug}`}
            className="ll-tap group flex flex-col items-center gap-3 rounded-3xl border-4 border-white/70 bg-white/80 p-6 shadow-xl transition active:scale-95"
          >
            <span
              className={`flex h-24 w-24 items-center justify-center rounded-full text-6xl shadow-inner ${g.color}`}
            >
              {g.emoji}
            </span>
            <span className="text-3xl font-extrabold text-slate-700">
              {g.name}
            </span>
            <span className="text-center text-base font-medium text-slate-500">
              {g.blurb}
            </span>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-center text-sm font-semibold text-slate-500">
        Made with 💛 for Lara
      </p>
    </main>
  );
}
