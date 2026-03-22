import React from 'react';
import aboutImage from '/img5.png'; // Add your photo here
import doctorData from '../data/doctorData';

const About = () => {
  const { title, description, highlights } = doctorData.about;
  
  return (
    <section className="about">
      <h2>{title}</h2>
      
      <div className="about-container">
        {/* Left: Portrait Image */}
        <div className="about-image">
          <div className="image-placeholder">
            <img className="aboutimg" src={aboutImage} alt="Dr. Jyoti Singh" />
          </div>
        </div>
        
        {/* Right: Description + Highlights */}
        <div className="about-content">
          <div className="about-description">
            {description}
          </div>
          
          {/* 3 Highlight Cards */}
          <div className="about-cards">
            {highlights.map((highlight, index) => (
              <div key={index} className="card highlight-card">
                <strong>{highlight.title}</strong>
                <p>{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
