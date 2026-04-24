import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { BossCard } from "@/components/BossCard";
import { getCourse } from "@/data/courses";

export default function CoursePage({ params }: { params: { courseId: string } }) {
  const course = getCourse(params.courseId);
  if (!course) notFound();

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6">
          <div className="text-sm font-bold text-cyan-200">{course.element} Course</div>
          <h1 className="mt-2 text-4xl font-black">{course.title}</h1>
          <p className="mt-2 text-slate-300">{course.description}</p>

          <h2 className="mt-8 text-xl font-black">Lessons</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-4">
            {course.lessons.map((lesson, index) => (
              <div key={lesson} className="rounded-2xl bg-slate-950/60 p-4">
                <div className="text-xs text-cyan-200">Lesson {index + 1}</div>
                <div className="font-bold">{lesson}</div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="mt-8 text-2xl font-black">Boss Fight Arena</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-5">
          {course.bosses.map((boss) => (
            <BossCard key={boss.id} courseId={course.id} boss={boss} />
          ))}
        </div>
      </main>
    </>
  );
}
