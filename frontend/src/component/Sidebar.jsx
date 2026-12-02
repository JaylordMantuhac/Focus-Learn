import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkClass = ({ isActive }) =>
    "block rounded-lg px-3 py-2 text-lg " +
    (isActive ? "bg-white text-[#26562e]" : "hover:bg-white/20");

  return (
    <nav className="bg-[#26562e] text-white p-4 md:w-56 md:min-h-screen font-[Fredoka]">
      <h2 className="text-2xl font-semibold mb-4">FocusLearn</h2>
      <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/courses" className={linkClass}>Courses</NavLink>
      <NavLink to="/lesson" className={linkClass}>Lesson</NavLink>
    </nav>
  );
}

export default Sidebar;