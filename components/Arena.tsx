"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Boss, Course } from "@/types/game";
import { generateMockQuestions } from "@/lib/questionEngine";
import { addWin } from "@/lib/storage";
import { HPBar } from "./HPBar";
import { getBossSprite } from "@/data/sprites";

export function Arena({ course, boss }: { course: Course; boss: Boss }) {
  const questions = useMemo(
    () => generateMockQuestions(course.id, boss.level),
    [course.id, boss.level]
  );

  const [playerHP, setPlayerHP] = useState(100);
  const [bossHP, setBossHP] = useState(100);
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState("Izaberi tačan odgovor i napadni bossa.");
  const [finished, setFinished] = useState(false);
  const [won, setWon] = useState(false);
  const [playerAnim, setPlayerAnim] = useState("sprite-idle");
  const [bossAnim, setBossAnim] = useState("sprite-boss");

  const question = questions[index];

  function flash(type: "playerAttack" | "bossHit" | "playerHit") {
    if (type === "playerAttack") {
      setPlayerAnim("sprite-idle sprite-attack");
      setTimeout(() => setPlayerAnim("sprite-idle"), 420);
    }
    if (type === "bossHit") {
      setBossAnim("sprite-boss sprite-hit");
      setTimeout(() => setBossAnim("sprite-boss"), 420);
    }
    if (type === "playerHit") {
      setPlayerAnim("sprite-idle sprite-hit");
      setTimeout(() => setPlayerAnim("sprite-idle"), 420);
    }
  }

  function handleAnswer(answerIndex: number) {
    if (finished || !question) return;

    const isCorrect = answerIndex === question.correctIndex;
    const nextBossHP = isCorrect ? bossHP - 20 : bossHP;
    const nextPlayerHP = isCorrect ? playerHP : playerHP - 20;

    if (isCorrect) {
      flash("playerAttack");
      setTimeout(() => flash("bossHit"), 150);
    } else {
      flash("playerHit");
    }

    setBossHP(nextBossHP);
    setPlayerHP(nextPlayerHP);
    setMessage(isCorrect ? `TAČNO! ${question.explanation}` : `NETAČNO! ${question.explanation}`);

    const nextIndex = index + 1;

    if (nextBossHP <= 0) {
      setWon(true);
      setFinished(true);
      addWin(boss.rewardXp, `${course.id}_${boss.id}`);
      return;
    }

    if (nextPlayerHP <= 0 || nextIndex >= questions.length) {
      const didWin = nextBossHP <= nextPlayerHP;
      setWon(didWin);
      setFinished(true);
      if (didWin) addWin(boss.rewardXp, `${course.id}_${boss.id}`);
      return;
    }

    setTimeout(() => setIndex(nextIndex), 750);
  }

  function resetFight() {
    setPlayerHP(100);
    setBossHP(100);
    setIndex(0);
    setMessage("Rage rematch. Nova šansa.");
    setFinished(false);
    setWon(false);
  }

  return (
    <main className="mx-auto max-w-7xl px-5 pb-10">
      <section className="pixel-panel scanline relative overflow-hidden rounded-none p-4">
        <div className="mb-4 flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <div className="text-xs font-black text-lime-400">ARENA — {course.title}</div>
            <h1 className="text-3xl font-black">{boss.name}</h1>
            <p className="text-xs text-slate-400">BOSS {boss.level}/5 · {boss.title}</p>
          </div>
          <Link href={`/courses/${course.id}`} className="pixel-button bg-red-950 px-4 py-3 text-center text-xs font-black">
            ODUSTANI
          </Link>
        </div>

        <div
          className="relative min-h-[365px] overflow-hidden border-4 border-slate-900 bg-black bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/arena-bg.svg')" }}
        >
          <div className="absolute left-6 top-6 z-10 w-[42%]">
            <HPBar label="IGRAČ" value={playerHP} />
          </div>
          <div className="absolute right-6 top-6 z-10 w-[42%]">
            <HPBar label={boss.name.toUpperCase()} value={bossHP} />
          </div>

          <div className="absolute bottom-20 left-[12%] z-10">
            <img src="/assets/player.svg" alt="Player" className={`${playerAnim} h-[150px] w-[150px]`} />
          </div>

          <div className="absolute bottom-20 right-[12%] z-10">
            <img src={getBossSprite(course.id, boss.level)} alt={boss.name} className={`${bossAnim} h-[170px] w-[170px]`} />
          </div>

          <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-5xl font-black text-white drop-shadow-[4px_4px_0_#000]">
            VS
          </div>
        </div>

        <div className="mt-4 border-4 border-slate-900 bg-slate-950 p-4">
          {finished ? (
            <div>
              <h2 className="text-3xl font-black text-lime-400">{won ? "VICTORY!" : "DEFEAT!"}</h2>
              <p className="mt-2 text-slate-300">
                {won
                  ? `Osvojio si ${boss.rewardXp} XP i novi trofej.`
                  : "Pokušaj ponovo. Boss dobija nova pitanja."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={resetFight} className="pixel-button bg-lime-500 px-5 py-3 font-black text-black">
                  RAGE REMATCH
                </button>
                <Link href="/profile" className="pixel-button bg-slate-800 px-5 py-3 font-black">
                  PROFIL
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-lime-400">
                PITANJE {index + 1}/5
              </div>
              <h2 className="text-xl font-black">{question.question}</h2>
              <p className="mt-2 min-h-6 text-xs text-slate-300">{message}</p>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {question.answers.map((answer, answerIndex) => (
                  <button
                    key={`${answer}-${answerIndex}`}
                    onClick={() => handleAnswer(answerIndex)}
                    className="pixel-button bg-slate-900 p-4 text-left text-sm font-black hover:bg-lime-600 hover:text-black"
                  >
                    {String.fromCharCode(65 + answerIndex)}) {answer}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
