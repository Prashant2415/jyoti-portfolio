import React, { useState } from "react";
import '../../shared/shared.css';
const Accordion = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="horizontal-accordion">
      {data.map((item, index) => (
        <div className="accordion-item-custom" key={index}>
          
          <button
            className={`accordion-btn ${
              activeIndex === index ? "active" : ""
            }`}
            onClick={() => handleToggle(index)}
          >
            {item.title}
          </button>

          <div
            className={`accordion-content ${
              activeIndex === index ? "open" : ""
            }`}
          >
            <div className="accordion-body">
              {item.description}
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default Accordion;