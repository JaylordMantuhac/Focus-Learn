import LessonReader from "./component/LessonReader";
import sampleContentPages from "./data/sampleContentPages";
import CourseList from "./component/CourseList";
import sampleCourses from "./data/sampleCourses";   

function App(){
    //return <LessonReader pages={sampleContentPages} />
    return <CourseList courses={sampleCourses} />;
}
export default App;