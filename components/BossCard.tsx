import Link from "next/link";
import { Boss } from "@/types/game";
import { getBossSprite } from "@/data/sprites";

export function BossCard({ courseId, boss }: { courseId: string; boss: Boss }) {
  return (
    <Link
      href={`/fight/${courseId}/${boss.id}`}
      className="pixel-panel group rounded-none p-4 transition hover:-translate-y-1 hover:bg-lime-500/10"
    >
      <div className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
        BOSS {boss.level}/5
      </div>
      <div className="mt-2 grid place-items-center rounded-none bg-black/40 p-2">
        <img src={getBossSprite(courseId, boss.level)} alt={boss.name} className="sprite-boss h-24 w-24" />
      </div>
      <div className="mt-3 text-lg font-black">{boss.name}</div>
      <div className="text-xs text-slate-400">{boss.title}</div>
      <div className="mt-3 text-xs font-black text-amber-300">+{boss.rewardXp} XP</div>
    </Link>
  );
}
