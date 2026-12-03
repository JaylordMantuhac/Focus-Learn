import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function readProgress() { try { return JSON.parse(localStorage.getItem("courseProgress")) || {}; } catch { return {}; } }

function LessonReader({ pages, courses = [], profile }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const courseId = Number(searchParams.get("course")) || courses[0]?.courseId || 1;
  const moduleId = Number(searchParams.get("module"));
  const course = courses.find((item) => item.courseId === courseId) || courses[0];
  const coursePages = useMemo(() => pages.filter((page) => !page.courseID || page.courseID === courseId), [pages, courseId]);
  const requestedIndex = coursePages.findIndex((page) => page.moduleID === moduleId);
  const [index, setIndex] = useState(() => Math.max(0, requestedIndex));
  const [focusMode, setFocusMode] = useState(Boolean(profile?.focusModeDefault));
  const [readingSpeed, setReadingSpeed] = useState(String(profile?.ttsSpeed || 1));
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => { localStorage.setItem("courseProgress", JSON.stringify(progress)); }, [progress]);
  const page = coursePages[index];
  const completed = progress[courseId]?.completed || [];
  const isComplete = coursePages.length > 0 && completed.length >= coursePages.length;
  const markComplete = () => { const nextCompleted = [...new Set([...completed, index])]; const nextProgress = { ...progress, [courseId]: { ...(progress[courseId] || {}), completed: nextCompleted } }; setProgress(nextProgress); localStorage.setItem("courseProgress", JSON.stringify(nextProgress)); const allCompletedIds = JSON.parse(localStorage.getItem("completedIds")) || []; const pageId = page.pageId; if (!allCompletedIds.includes(pageId)) localStorage.setItem("completedIds", JSON.stringify([...allCompletedIds, pageId])); if (index < coursePages.length - 1) setIndex(index + 1); };
  const readAloud = () => { if (!page || !window.speechSynthesis) return; window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(`${page.heading}. ${page.bodyText}`); utterance.rate = Number(readingSpeed); window.speechSynthesis.speak(utterance); };
  if (!page) return <section className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]"><p>No lesson is available yet.</p></section>;

  return <section className={`min-h-screen p-6 font-[Fredoka] text-[#243324] ${focusMode ? "bg-[#f4f7ed]" : "bg-[#fffdf5]"}`}><div className={`${focusMode ? "max-w-3xl" : "max-w-2xl"} mx-auto mt-6`}>
    <div className="mb-4 flex flex-wrap gap-2">{!focusMode && <button type="button" onClick={() => navigate(`/modules?course=${courseId}`)} className="rounded-lg border border-[#26562e] px-3 py-2 text-sm font-semibold text-[#26562e]">All courses</button>}<button type="button" onClick={readAloud} className="rounded-lg border border-[#26562e] px-3 py-2 text-sm font-semibold text-[#26562e]">Read aloud</button><button type="button" onClick={() => window.speechSynthesis?.cancel()} className="rounded-lg border border-[#26562e] px-3 py-2 text-sm font-semibold text-[#26562e]">Stop</button><label className="flex items-center gap-2 rounded-lg border border-[#b7cb9f] bg-white px-3 py-2 text-sm">Reading speed<select value={readingSpeed} onChange={(event) => setReadingSpeed(event.target.value)} className="bg-transparent font-semibold"><option value="0.75">Slower</option><option value="1">Normal</option><option value="1.25">Faster</option></select></label><button type="button" onClick={() => setFocusMode((current) => !current)} className="rounded-lg bg-[#26562e] px-3 py-2 text-sm font-semibold text-white">{focusMode ? "Exit Focus Mode" : "Enter Focus Mode"}</button></div>
    <article className="rounded-2xl border border-[#b7cb9f] bg-white p-6 shadow-sm"><p className="text-sm font-semibold text-[#26562e]">{course?.courseName} · Lesson {index + 1} of {coursePages.length}</p><p className="mt-1 text-sm text-[#243324]/60">{completed.length} of {coursePages.length} complete</p><h1 className="mt-5 text-3xl font-bold">{page.heading}</h1><p className="mt-4 text-lg leading-relaxed">{page.bodyText}</p>{page.example && <section className="mt-5 rounded-xl bg-[#eef6e9] p-4"><h2 className="font-semibold">Worked example</h2><p className="mt-2 leading-relaxed">{page.example}</p></section>}<div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => setIndex((current) => Math.max(0, current - 1))} disabled={index === 0} className="rounded-lg border border-[#26562e] px-4 py-2 text-sm font-semibold text-[#26562e] disabled:cursor-not-allowed disabled:opacity-40">Previous lesson</button><button type="button" onClick={markComplete} disabled={isComplete && index === coursePages.length - 1} className="rounded-lg bg-[#26562e] px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">{index < coursePages.length - 1 ? "Complete and continue" : isComplete ? "Course complete" : "Complete lesson"}</button></div></article>
  </div></section>;
}

export default LessonReader;
