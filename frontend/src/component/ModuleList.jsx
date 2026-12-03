import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function readProgress() {
  try { return JSON.parse(localStorage.getItem("courseProgress")) || {}; } catch { return {}; }
}

function ModuleList({ modules, courses }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [progress, setProgress] = useState(readProgress);
  const selectedCourseId = Number(searchParams.get("course")) || courses[0]?.courseId;
  const selectedCourse = courses.find((course) => course.courseId === selectedCourseId) || courses[0];
  const courseModules = useMemo(() => modules.filter((module) => module.courseID === selectedCourse?.courseId).sort((a, b) => a.sequenceOrder - b.sequenceOrder), [modules, selectedCourse]);

  useEffect(() => { localStorage.setItem("courseProgress", JSON.stringify(progress)); }, [progress]);
  const completed = progress[selectedCourse?.courseId]?.completed || [];
  const openModule = (module) => { const nextProgress = { ...progress, [selectedCourse.courseId]: progress[selectedCourse.courseId] || { completed: [] } }; localStorage.setItem("courseProgress", JSON.stringify(nextProgress)); setProgress(nextProgress); navigate(`/lesson?course=${selectedCourse.courseId}&module=${module.moduleID}`); };

  return (
    <section className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]"><div className="mx-auto max-w-5xl">
      <div className="mb-6"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#26562e]">Module</p><h1 className="mt-2 text-3xl font-bold">Course modules</h1><p className="mt-2 text-lg text-[#243324]/70">Work through each lesson in order.</p></div>
      <div className="mb-7 flex flex-wrap gap-2" aria-label="Choose a course">{courses.map((course) => <button key={course.courseId} type="button" onClick={() => setSearchParams({ course: String(course.courseId) })} className={`rounded-lg border px-4 py-2 text-sm font-semibold ${course.courseId === selectedCourse?.courseId ? "border-[#26562e] bg-[#26562e] text-white" : "border-[#b7cb9f] bg-white text-[#26562e] hover:bg-[#eef6e9]"}`}>{course.courseName}</button>)}</div>
      {selectedCourse && <article className="rounded-2xl border border-[#b7cb9f] bg-white p-6 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-sm text-[#243324]/60">{completed.length} of {courseModules.length} lessons complete</p><h2 className="mt-1 text-2xl font-semibold">{selectedCourse.courseName}</h2><p className="mt-2 max-w-2xl text-lg text-[#243324]/75">{selectedCourse.description}</p></div><button type="button" onClick={() => navigate(`/lesson?course=${selectedCourse.courseId}`)} className="rounded-lg bg-[#26562e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173b20]">Open lesson reader</button></div><ol className="mt-6 grid gap-3">{courseModules.map((module) => { const isComplete = completed.includes(module.sequenceOrder - 1); return <li key={module.moduleID} className="flex flex-wrap items-center gap-4 rounded-xl border border-[#d5dfcd] bg-[#fffdf5] p-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#dcebd4] font-semibold text-[#26562e]">{module.sequenceOrder}</span><div className="min-w-[12rem] flex-1"><h3 className="text-lg font-semibold">{module.title}</h3><p className="text-sm text-[#243324]/65">{module.description || "Sequential lesson in this course"}</p></div><span className="text-sm font-semibold text-[#26562e]">{isComplete ? "Complete" : `Lesson ${module.sequenceOrder}`}</span><button type="button" onClick={() => openModule(module)} className="rounded-lg border border-[#26562e] px-3 py-2 text-sm font-semibold text-[#26562e] hover:bg-[#eef6e9]">{isComplete ? "Review" : "Start module"}</button></li>; })}</ol></article>}
    </div></section>
  );
}

export default ModuleList;
