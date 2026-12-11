import React from "react";
import german from "../lessons/german.jsx";
import spanish from "../lessons/spanish.jsx";
import turkish from "../lessons/turkish.jsx";
import korean from "../lessons/korean.jsx";
import italian from "../lessons/italian.jsx";
import english from "../lessons/english.jsx";

const lessons = [german, spanish, turkish, korean, italian, english];

function LessonContent({ language, lesson }) {
    if (lessons[language]) {
        return lessons[language][lesson] || null;
    }
    return null;
}

export default LessonContent;
