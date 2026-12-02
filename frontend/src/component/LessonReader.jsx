import { useState, useEffect } from "react";

function LessonReader({ pages }) {
  const [index, setIndex] = useState(0);
    const [completedIds, setCompletedIds] = useState(
    () => JSON.parse(localStorage.getItem("completedIds")) || []
  );

  useEffect(() => {
    localStorage.setItem("completedIds", JSON.stringify(completedIds));
  }, [completedIds]);

  const page = pages[index];
  const isCourseComplete = completedIds.length === pages.length;

  const handleComplete = () => {
    if (!completedIds.includes(page.pageId)) {
      setCompletedIds([...completedIds, page.pageId]);
    }
    if (index < pages.length - 1) {
      setIndex(index + 1);
    }
  };

  const handleRestart = () => {
    setCompletedIds([]);
    setIndex(0);
  };

  if (isCourseComplete) {
    return (
      <div className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324] flex items-center justify-center">
        <div className="rounded-2xl border border-[#243324]/15 bg-white p-8 shadow-sm text-center max-w-md">
          <h1 className="text-3xl font-bold mb-2">Course complete! 🎉</h1>
          <p className="text-lg mb-6">You finished all {pages.length} lessons. Great focus!</p>
          <button
            onClick={handleRestart}
            className="rounded-xl bg-[#26562e] px-5 py-2 text-white text-lg"
          >
            Start again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white border border-[#243324]/15 rounded-2xl shadow-sm">
        <p className="text-lg font-semibold text-[#26562e] mb-2">
          {completedIds.length} of {pages.length} complete
        </p>
        <p className="text-base opacity-70">Lesson {index + 1} of {pages.length}</p>
        <h2 className="text-2xl font-bold mt-2">{page.heading}</h2>
        <p className="mt-3 text-lg leading-relaxed">{page.bodyText}</p>

        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
            className="px-5 py-2 border border-[#26562e] text-[#26562e] text-lg rounded-xl disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous lesson
          </button>
          <button
            onClick={handleComplete}
            className="px-5 py-2 bg-[#26562e] text-white text-lg rounded-xl"
          >
            Complete and continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default LessonReader;