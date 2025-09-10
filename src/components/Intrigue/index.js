import React from "react";

function Intrigue({ time = "13:30" }) {
    return (
        <div className="intrigue-box">
            <div>- Знаєш як заінтригувати?</div>
            <div>- Як?</div>
            <div>- О {time} розповім :)</div>
        </div>
    )
}

export default Intrigue;
