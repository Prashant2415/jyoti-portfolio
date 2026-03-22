import React from 'react';
import doctorData from '../data/doctorData';
import './styles.css'; // Optional separate CSS

const Skills = () => {
  const { title, coreSkills } = doctorData.skills;
  
  return (
    <section className="skills">
      <h2>{title}</h2>
      <div className="skills-container">
        {coreSkills.map((skill, index) => (
          <div key={index} className="skill-tag">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
