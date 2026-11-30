import LessonReader from "./component/LessonReader";
import sampleContentPages from "./data/sampleContentPages";

function App(){
 return <LessonReader pages={sampleContentPages} />
}
export default App