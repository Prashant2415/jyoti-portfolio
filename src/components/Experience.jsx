import React from 'react';
import doctorData from '../data/doctorData';
import './styles.css'; // Optional separate CSS

const Experience = () => {
  const { title, currentRole } = doctorData.experience;
  
  return (
    <section className="experience">
      <h2>{title}</h2>
      
      <div className="experience-card">
        <div className="experience-header">
          <h3 className="experience-position">{currentRole.position}</h3>
          <div className="experience-badge">Current Role</div>
        </div>
        
        <ul className="experience-list">
          {currentRole.responsibilities.map((responsibility, index) => (
            <li key={index} className="experience-item">
              {responsibility}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
