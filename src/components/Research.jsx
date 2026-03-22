import React from 'react';
import doctorData from '../data/doctorData';
import './styles.css'; // Optional separate CSS

const Research = () => {
  const { title, thesis, publications, presentations, academicActivities } = doctorData.research;
  
  return (
    <section className="research">
      <h2>{title}</h2>
      
      {/* Featured Thesis */}
      <div className="research-thesis">
        <div className="research-thesis-badge">Thesis</div>
        <h3 className="research-thesis-title">{thesis.title}</h3>
        <p className="research-thesis-description">{thesis.description}</p>
      </div>

      <div className="research-grid">
        {/* Publications */}
        <div className="research-category">
          <h4 className="research-category-title">Publications</h4>
          <ul className="research-list">
            {publications.map((pub, index) => (
              <li key={index} className="research-item">{pub}</li>
            ))}
          </ul>
        </div>

        {/* Presentations */}
        <div className="research-category">
          <h4 className="research-category-title">Presentations</h4>
          <ul className="research-list">
            {presentations.map((pres, index) => (
              <li key={index} className="research-item">{pres}</li>
            ))}
          </ul>
        </div>

        {/* Academic Activities */}
        <div className="research-category">
          <h4 className="research-category-title">Academic Activities</h4>
          <ul className="research-list">
            {academicActivities.map((activity, index) => (
              <li key={index} className="research-item">{activity}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Research;
