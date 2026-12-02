import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import LessonReader from "./component/LessonReader";
import sampleContentPages from "./data/sampleContentPages";
import CourseList from "./component/CourseList";
import sampleCourses from "./data/sampleCourses";

function App() {
  return (
    <div className="md:flex">
      <Sidebar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/courses" />} />
          <Route path="/courses" element={<CourseList courses={sampleCourses} />} />
          <Route path="/lesson" element={<LessonReader pages={sampleContentPages} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;