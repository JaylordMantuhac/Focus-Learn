import { NavLink } from "react-router-dom";

function Sidebar({ user, onLogout }) {
  const linkClass = ({ isActive }) =>
    "block rounded-lg px-3 py-2 text-lg " +
    (isActive ? "bg-white text-[#26562e]" : "hover:bg-white/20");

  return (
    <nav className="bg-[#26562e] text-white p-4 md:w-56 md:min-h-screen font-[Fredoka]">
      <h2 className="text-2xl font-semibold mb-4">FocusLearn</h2>
      <div className="mb-4 rounded-lg bg-white/10 px-3 py-2 text-sm">
        <p className="font-semibold">{user?.avatar} {user?.username}</p>
        <p className="opacity-75">{user?.role?.toLowerCase()}</p>
      </div>
      <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/courses" className={linkClass}>Courses</NavLink>
      <NavLink to="/modules" className={linkClass}>Modules</NavLink>
      <NavLink to="/lesson" className={linkClass}>Lesson</NavLink>
      <NavLink to="/accessibility-profile" className={linkClass}>Accessibility</NavLink>
      <button type="button" onClick={onLogout} className="mt-4 rounded-lg px-3 py-2 text-left text-lg hover:bg-white/20">Log out</button>
    </nav>
  );
}

export default Sidebar;
