import Link from "next/link";
import { Course } from "@/types/game";

const courseIcon: Record<string, string> = {
  "programming-basics": "💻",
  "english-basics": "📕",
  "business-basics": "📈"
};

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.id}`}
      className="pixel-card group rounded-none border-4 border-slate-900 bg-slate-950/90 p-5 transition hover:-translate-y-1 hover:bg-lime-500/10"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-none bg-lime-500 px-2 py-1 text-xs font-black text-black">{course.element}</div>
        <div className="text-4xl">{courseIcon[course.id] ?? "📘"}</div>
      </div>
      <h2 className="text-2xl font-black leading-tight text-white">{course.title}</h2>
      <p className="mt-3 min-h-12 text-sm text-slate-300">{course.description}</p>
      <div className="mt-5 flex items-end justify-between">
        <img src="/assets/player.svg" alt="player" className="sprite-idle h-[72px] w-[72px]" />
        <div className="text-right text-xs font-black text-lime-400">
          4 LEKCIJE<br />5 BOSSEVA
        </div>
      </div>
    </Link>
  );
}
