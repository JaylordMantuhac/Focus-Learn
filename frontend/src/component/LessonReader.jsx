import {useState} from "react"

function LessonReader({ pages }) {
    const [index, setIndex] = useState(0);

    const page = pages[index]; 
    return (
        <div>
            <p>Lesson {index + 1}/{pages.length}</p>
            <h2>{page.heading}</h2>
            <p>{page.bodyText}</p>
            <button onClick={() => setIndex(index - 1)} disabled={index === 0}>
                Previous lesson
            </button>
            <button onClick={() => setIndex(index + 1)} disabled={index === pages.length - 1}>
                Complete and Continue
            </button>
        </div>
    );
}

export default LessonReader