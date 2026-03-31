import React from 'react';
import './CircularText.css';

const CircularText = ({ text = "GET IN TOUCH · GET IN TOUCH · GET IN TOUCH ·", id = "circlePath", children }) => {
    return (
        <span className="circular-text-container">
            <svg viewBox="0 0 100 100" className="circular-text-svg">
                <path
                    id={id}
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                />
                <text className="circular-text">
                    <textPath xlinkHref={`#${id}`}>
                        {text}
                    </textPath>
                </text>
            </svg>
            {children && <div className="circular-text-center">{children}</div>}
        </span>
    );
};

export default CircularText;
