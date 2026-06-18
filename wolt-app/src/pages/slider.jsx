import React, { useState } from 'react';
import './slider.css';

function Slider({ title, items, renderItem, itemsPerPage = 5 }) {
    const [startIndex, setStartIndex] = useState(0);

    const next = () => {
        if (startIndex + itemsPerPage < items.length) {
            setStartIndex(startIndex + itemsPerPage);
        }
    };

    const prev = () => {
        if (startIndex - itemsPerPage >= 0) {
            setStartIndex(startIndex - itemsPerPage);
        }
    };

    const visibleItems = items.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="slider-container">
            <div className="slider-header">
                <h2>{title}</h2>
                <div className="nav-controls">
                    <button onClick={prev} disabled={startIndex === 0}>←</button>
                    <button onClick={next} disabled={startIndex + itemsPerPage >= items.length}>→</button>
                </div>
            </div>
            <div className="slider-track">
                {visibleItems.map((item, index) => (
                    <div key={item.id || index} className="slider-item">
                        {renderItem(item)}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Slider;