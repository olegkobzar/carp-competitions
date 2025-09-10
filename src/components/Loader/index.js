import React from "react";
import './style.scss';

function Loader({ text = "Завантаження результатів..." }) {
    return (
        <div className="loading">
            <div className="hourglass"></div>
            <div>{text}</div>
        </div>
    )
}

export default Loader;