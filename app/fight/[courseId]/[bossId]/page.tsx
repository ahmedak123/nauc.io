import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Arena } from "@/components/Arena";
import { getBoss, getCourse } from "@/data/courses";

export default function FightPage({
  params
}: {
  params: { courseId: string; bossId: string };
}) {
  const course = getCourse(params.courseId);
  const boss = getBoss(params.courseId, params.bossId);

  if (!course || !boss) notFound();

  return (
    <>
      <Nav />
      <Arena course={course} boss={boss} />
    </>
  );
}
