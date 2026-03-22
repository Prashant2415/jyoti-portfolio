import React from 'react';
import doctorData from '../data/doctorData';
import './styles.css';

const Training = () => {
  const { title, events } = doctorData.trainingAndConferences;
  
  return (
    <section className="training">
      <h2>{title}</h2>
      
      <div className="training-grid">
        {events.map((event, index) => (
          <div key={index} className="training-card">
            <div className="training-card-icon">🎓</div>
            <h3 className="training-card-title">{event}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Training;
