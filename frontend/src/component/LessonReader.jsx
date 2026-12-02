import { useState } from "react"

function LessonReader({ pages }) {
    const [index, setIndex] = useState(0);

    const page = pages[index];
    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-[#fffdf5] border border-gray-200 rounded-xl">
            <p className="text-sm text-gray-500">Lesson {index + 1} of {pages.length}</p>
            <h2 className="text-xl font-bold mt-2">{page.heading}</h2>
            <p className="mt-3 leading-relaxed">{page.bodyText}</p>

            <div className="flex gap-2 mt-6">
                <button
                    onClick={() => setIndex(index - 1)}
                    disabled={index === 0}
                    className="px-4 py-2 border rounded-lg disabled:opacity-40"
                >
                    Previous lesson
                </button>
                <button
                    onClick={() => setIndex(index + 1)}
                    disabled={index === pages.length - 1}
                    className="px-4 py-2 bg-[#26562e] text-white rounded-lg disabled:opacity-40"
                >
                    Complete and continue
                </button>
            </div>
        </div>
    );
}

export default LessonReader