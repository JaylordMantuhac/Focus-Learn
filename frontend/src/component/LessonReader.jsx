import {useState} from "react"

function LessonReader({ pages }) {
    const [index, setIndex] = useState(0);
    const page = pages[index]; 
    return (
        <div>
            <h2>{page.heading}</h2>
            <p>{page.bodyText}</p>
        </div>
    );
}

export default LessonReader