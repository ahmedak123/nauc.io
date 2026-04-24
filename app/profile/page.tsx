"use client";

import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { getProgress, PlayerProgress } from "@/lib/storage";

export default function ProfilePage() {
  const [progress, setProgress] = useState<PlayerProgress>({
    username: "Player",
    xp: 0,
    wins: 0,
    trophies: []
  });

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="text-4xl font-black">Player Profile</h1>

        <section className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
            <div className="text-sm text-slate-400">Username</div>
            <div className="mt-2 text-3xl font-black">{progress.username}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
            <div className="text-sm text-slate-400">XP</div>
            <div className="mt-2 text-3xl font-black">{progress.xp}</div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
            <div className="text-sm text-slate-400">Boss Wins</div>
            <div className="mt-2 text-3xl font-black">{progress.wins}</div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.06] p-6">
          <h2 className="text-2xl font-black">Trophies</h2>
          {progress.trophies.length === 0 ? (
            <p className="mt-3 text-slate-300">Još nemaš trofeje. Pobedi prvog bossa.</p>
          ) : (
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {progress.trophies.map((trophy) => (
                <div key={trophy} className="rounded-2xl bg-amber-300/10 p-4 text-amber-100">
                  🏆 {trophy}
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
