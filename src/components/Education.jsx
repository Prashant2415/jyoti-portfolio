import React from 'react';
import doctorData from '../data/doctorData';
import './styles.css';

const Education = () => {
  const { title, degrees } = doctorData.education;
  
  return (
    <section className="education">
      <h2>{title}</h2>
      
      <div className="education-timeline">
        {degrees.map((degree, index) => (
          <div key={index} className={`education-card ${index === 0 ? 'featured' : ''}`}>
            <div className="education-date">{degree.duration}</div>
            <div className="education-content">
              <h3 className="education-degree">{degree.degree}</h3>
              <div className="education-institution">{degree.institution}</div>
              <p className="education-description">{degree.description}</p>
            </div>
            <div className="education-connector"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
