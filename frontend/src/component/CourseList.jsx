import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function readProgress() {
  try {
    return JSON.parse(localStorage.getItem("courseProgress")) || {};
  } catch {
    return {};
  }
}

function CourseList({ courses }) {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => {
    localStorage.setItem("courseProgress", JSON.stringify(progress));
  }, [progress]);

  const startCourse = (courseId) => {
    const nextProgress = { ...progress, [courseId]: progress[courseId] || { completed: [] } };
    localStorage.setItem("courseProgress", JSON.stringify(nextProgress));
    setProgress(nextProgress);
    const enrolledIds = JSON.parse(localStorage.getItem("enrolledIds")) || [];
    if (!enrolledIds.includes(courseId)) localStorage.setItem("enrolledIds", JSON.stringify([...enrolledIds, courseId]));
    navigate(`/modules?course=${courseId}`);
  };

  return (
    <section className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#26562e]">Course</p><h1 className="mt-2 text-3xl font-bold">Choose a course</h1><p className="mt-2 text-lg text-[#243324]/70">Browse the library and continue at your own pace.</p></div>
        <div className="grid gap-4 md:grid-cols-3">
          {courses.map((course) => {
            const completed = progress[course.courseId]?.completed?.length || 0;
            const total = course.lessonCount || 1;
            const started = Boolean(progress[course.courseId]);
            return <article key={course.courseId} className="flex flex-col rounded-2xl border border-[#b7cb9f] bg-white p-5 shadow-sm"><h2 className="text-xl font-semibold">{course.courseName}</h2><p className="mt-2 flex-1 text-base leading-relaxed text-[#243324]/75">{course.description}</p><label className="mt-5 text-sm font-medium" htmlFor={`progress-${course.courseId}`}>{completed} of {total} lessons complete</label><progress id={`progress-${course.courseId}`} className="mt-2 h-3 w-full accent-[#387237]" value={completed} max={total} /><button type="button" onClick={() => startCourse(course.courseId)} className="mt-5 rounded-lg bg-[#26562e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173b20]">{completed >= total ? "Review course" : started ? "Continue course" : "Start course"}</button></article>;
          })}
        </div>
      </div>
    </section>
  );
}

export default CourseList;
