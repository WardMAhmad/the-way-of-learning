import React, { useState } from "react";

function Alphabet({ letters }) {
    const [selected, setSelected] = useState(0);
    return (
        <div className="alphabet">
            <div className="letter-row">
                {letters.map((letter, index) => (
                    <button key={index} type="button"
                        className={selected === index ? "letter-selected" : "letter-button"}
                        onClick={() => setSelected(index)}>
                        {letter[0]}
                    </button>
                ))}
            </div>
            <div className="letter-result">
                <h3>{letters[selected][0]}</h3>
                <p>Approximate pronunciation: {letters[selected][1]}</p>
            </div>
        </div>
    );
}

export default Alphabet;
