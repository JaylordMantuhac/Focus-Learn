import { useState, useEffect } from "react";

function Dashboard({ courses, pages }) {
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const lastVisit = localStorage.getItem("lastVisit");
    const savedStreak = Number(localStorage.getItem("streak")) || 0;

    let newStreak;
    if (lastVisit === today.toDateString()) {
      newStreak = savedStreak || 1;
    } else if (lastVisit === yesterday.toDateString()) {
      newStreak = savedStreak + 1;
    } else {
      newStreak = 1;
    }

    localStorage.setItem("streak", newStreak);
    localStorage.setItem("lastVisit", today.toDateString());
    setStreak(newStreak);
  }, []);

  const enrolledIds = JSON.parse(localStorage.getItem("enrolledIds")) || [];
  const completedIds = JSON.parse(localStorage.getItem("completedIds")) || [];
  const enrolledCourses = courses.filter((course) => enrolledIds.includes(course.courseId));
  const percent = Math.round((completedIds.length / pages.length) * 100);

  return (
    <div className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
      <h1 className="text-3xl font-bold text-center mt-10 mb-6">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 max-w-4xl mx-auto">
        <div className="rounded-2xl border border-[#243324]/15 bg-white p-6 shadow-sm text-center">
          <p className="text-5xl">🔥</p>
          <p className="text-3xl font-bold mt-2">{streak}-day streak</p>
          <p className="text-lg mt-2">
            {streak === 1 ? "Great start! Come back tomorrow." : "Keep it going!"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#243324]/15 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Lesson progress</h2>
          <p className="text-lg mt-2">{completedIds.length} of {pages.length} complete</p>
          <div className="mt-3 h-4 w-full rounded-full bg-gray-200">
            <div className="h-4 rounded-full bg-[#26562e]" style={{ width: `${percent}%` }}></div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#243324]/15 bg-white p-6 shadow-sm md:col-span-2">
          <h2 className="text-xl font-semibold mb-2">My courses</h2>
          {enrolledCourses.length === 0 ? (
            <p className="text-lg">No courses yet. Go to Courses to enroll.</p>
          ) : (
            <ul className="text-lg list-disc pl-6">
              {enrolledCourses.map((course) => (
                <li key={course.courseId}>{course.courseName}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;