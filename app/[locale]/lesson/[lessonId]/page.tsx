import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { getLesson, getUserProgress, getUserSubscription } from "@/db/queries";
import { Quiz } from "../quiz";

const LessonIDPage = async ({
  params,
}: {
  params: Promise<{ locale: string; lessonId: string }>;
}) => {
  const { lessonId } = await params;
  const lessonData = getLesson(+lessonId);
  const userProgressData = getUserProgress();
  const userSubscription = await getUserSubscription();
  const [lesson, userProgress] = await Promise.all([
    lessonData,
    userProgressData,
    userSubscription,
  ]);

  if (!lesson || !userProgress) redirect(`/${await getLocale()}/learn`);

  const initialPercentage =
    (lesson.challenges.filter((challenge) => challenge.complete).length /
      lesson.challenges.length) *
    100;

  return (
    <Quiz
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription}
    />
  );
};

export default LessonIDPage;
