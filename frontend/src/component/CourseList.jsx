function CourseList({courses}){

        return (
        <div className="min-h-screen bg-[#fffdf5] p-6 font-[Fredoka] text-[#243324]">
            <h1 className="text-3xl font-bold text-center mt-10 mb-6">Choose a Course</h1>
            <div className="grid gap-4 md:grid-cols-2">
                {courses.map((course) => (
                    <div key={course.courseId} className="rounded-2xl border border-[#243324]/15 bg-white p-5 shadow-sm">
                        <h2 className="text-xl font-semibold">{course.courseName}</h2>
                        <p className="mt-2 text-lg leading-relaxed">{course.description}</p>
                        <button className="mt-4 rounded-xl bg-[#26562e] px-5 py-2 text-white text-lg">Enroll</button>
                    </div>
                ))}
            </div>
        </div>    
    );
}

export default CourseList;