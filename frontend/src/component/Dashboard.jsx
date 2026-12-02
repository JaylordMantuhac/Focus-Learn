import { useState, useEffect } from "react";

function Dashboard() {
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

  return (
    <div className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
      <h1 className="text-3xl font-bold text-center mt-10 mb-6">Dashboard</h1>
      <div className="max-w-md mx-auto rounded-2xl border border-[#243324]/15 bg-white p-6 shadow-sm text-center">
        <p className="text-5xl">🔥</p>
        <p className="text-3xl font-bold mt-2">{streak}-day streak</p>
        <p className="text-lg mt-2">
          {streak === 1 ? "Great start! Come back tomorrow." : "Keep it going!"}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;