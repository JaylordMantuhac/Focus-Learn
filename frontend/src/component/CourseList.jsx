import {useState} from "react";

function CourseList({courses}){
        const [enrolledIds, setEnrolledIds] = useState([]);
        const handleEnroll = (courseId) => {
            setEnrolledIds([...enrolledIds, courseId]);
        }
            
        return (
        <div className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
            <h1 className="text-3xl font-bold text-center mt-10 mb-6">Choose a Course</h1>
            <div className="grid gap-4 md:grid-cols-2">
                {courses.map((course) => {
                    const isEnrolled = enrolledIds.includes(course.courseId);
                    return (
                    <div key={course.courseId} className="rounded-2xl border border-[#243324]/15 bg-white p-5 shadow-sm">
                        <h2 className="text-xl font-semibold">{course.courseName}</h2>
                        <p className="mt-2 text-lg leading-relaxed">{course.description}</p>
                        <button
                            onClick={() => handleEnroll(course.courseId)}
                            disabled={isEnrolled}
                            className="mt-4 rounded-xl bg-[#26562e] px-5 py-2 text-white text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            {isEnrolled ? "Enrolled" : "Enroll"}
                        </button>
                    </div>
                    );
                })}
            </div>
        </div>    
    );
}

export default CourseList;