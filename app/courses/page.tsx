import { Nav } from "@/components/Nav";
import { CourseCard } from "@/components/CourseCard";
import { courses } from "@/data/courses";

export default function CoursesPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-8">
        <h1 className="text-4xl font-black">Choose Course</h1>
        <p className="mt-2 text-slate-300">Završi kurs i otključaj boss fight arenu.</p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </main>
    </>
  );
}
