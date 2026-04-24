import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-7xl px-5 py-8">
        <section
          className="pixel-panel scanline relative overflow-hidden rounded-none bg-cover bg-center p-6"
          style={{ backgroundImage: "url('/assets/arena-bg.svg')" }}
        >
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1fr_0.9fr]">
            <div>
              <img src="/assets/logo.png" alt="Nauc.io logo" className="w-full max-w-md" />
              <p className="mt-4 max-w-xl text-lg font-black text-lime-400">
                UČI. BORI SE. NAPREDUJ.
              </p>
              <p className="mt-4 max-w-xl text-sm text-slate-200">
                Izaberi kurs, pređi lekcije, uđi u arenu i pobedi 5 bossova kroz pitanja.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/courses" className="pixel-button bg-lime-500 px-6 py-4 font-black text-black">
                  IZABERI KURS
                </Link>
                <Link href="/friends" className="pixel-button bg-slate-900 px-6 py-4 font-black text-white">
                  LEADERBOARD
                </Link>
              </div>
            </div>

            <div className="grid place-items-center">
              <div className="relative h-64 w-full">
                <img src="/assets/player.svg" alt="player" className="sprite-idle absolute bottom-0 left-12 z-10 h-[170px] w-[170px]" />
                <img src="/assets/boss-code-golem.svg" alt="boss" className="sprite-boss absolute bottom-0 right-10 z-10 h-[190px] w-[190px]" />
                <div className="absolute bottom-2 left-0 right-0 h-8 bg-lime-900/70" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
