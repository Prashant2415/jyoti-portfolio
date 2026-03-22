import React, { useState } from 'react';
import doctorData from '../data/doctorData';
import './styles.css'; // Optional separate CSS

const Services = () => {
  const { title, description, categories } = doctorData.services;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="services">
      <h2>{title}</h2>
      <p className="services-description">{description}</p>
      
      {/* Tab Buttons */}
      <div className="services-tabs">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`services-tab ${activeTab === index ? 'active' : ''}`}
            onClick={() => setActiveTab(index)}
          >
            {category.categoryName}
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className="services-panel">
        <div className="services-panel-content">
          <div className="services-category-description">
            <h3>{categories[activeTab].categoryName}</h3>
            <p>{categories[activeTab].description}</p>
          </div>
          
          <ul className="services-list">
            {categories[activeTab].items.map((item, index) => (
              <li key={index} className="services-list-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Services;
