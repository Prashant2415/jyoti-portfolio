import React from 'react';
import doctorData from '../data/doctorData';
import './styles.css'; // Optional separate CSS

const Community = () => {
  const { title, activities } = doctorData.communityWork;
  
  return (
    <section className="community">
      <h2>{title}</h2>
      
      <div className="community-grid">
        {activities.map((activity, index) => (
          <div key={index} className="community-card">
            <div className="community-card-icon">🤝</div>
            <h3 className="community-card-title">{activity}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Community;
