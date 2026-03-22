import React, { useState } from 'react';
import doctorData from '../data/doctorData';
import './styles.css'; // Optional separate CSS

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setStatus('Thank you! Your message has been sent. I\'ll respond within 24 hours.');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 5000);
  };

    const {profile, contactSection} = doctorData;
  return (
    <section className="contact">
      <h2>{contactSection.title}</h2>
      <p className="contact-description">{contactSection.description}</p>
      
      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon">✉️</div>
            <div>
              <h3>Email</h3>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <h3>Location</h3>
              <p>{profile.location}</p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon">🗣️</div>
            <div>
              <h3>Languages</h3>
              <p>{profile.languages.join(' • ')}</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message (pregnancy concerns, appointment, consultation...)"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          
          <button type="submit" className="cta-button">
            {contactSection.cta}
          </button>
          
          {status && <div className="form-status">{status}</div>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
