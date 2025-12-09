// frontend/src/pages/LandingPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './LandingPage.css';

const API_URL = 'https://fullstack-portfolio-1z9q.onrender.com/api';


function LandingPage() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    city: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
    fetchClients();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API_URL}/projects`);
      setProjects(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setLoading(false);
    }
  };

  const fetchClients = async () => {
    try {
      const response = await axios.get(`${API_URL}/clients`);
      setClients(response.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/contacts`, contactForm);
      setMessage('Contact form submitted successfully!');
      setContactForm({ fullName: '', email: '', mobileNumber: '', city: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error submitting form. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/newsletters`, { email: newsletterEmail });
      setMessage('Successfully subscribed to newsletter!');
      setNewsletterEmail('');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error subscribing. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="navbar">
            <div className="logo">
              <span className="logo-icon">⚡</span>
              <span className="logo-text">Portfolio</span>
            </div>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#clients">Clients</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">
            Welcome to Our <span className="highlight">Portfolio</span>
          </h1>
          <p className="hero-subtitle">Showcasing excellence in every project we deliver</p>
          <a href="#projects" className="hero-btn">Explore Our Work</a>
        </div>
      </section>

      {/* Our Projects Section */}
      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Projects</h2>
            <p className="section-subtitle">Discover our latest work and achievements</p>
          </div>
          
          {loading ? (
            <div className="loading">Loading projects...</div>
          ) : projects.length === 0 ? (
            <div className="no-projects">No projects available yet.</div>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <div key={project._id} className="project-card">
                  <div className="project-image-wrapper">
                    <img 
                      src={project.image || 'https://via.placeholder.com/450x350'} 
                      alt={project.name}
                      className="project-image"
                    />
                    <div className="project-overlay">
                      <span className="project-badge">Featured</span>
                    </div>
                  </div>
                  <div className="project-content">
                    <h3 className="project-title">{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <button className="read-more-btn">
                      <span>Read More</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Happy Clients Section */}
      <section id="clients" className="clients-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Happy Clients</h2>
            <p className="section-subtitle">What our clients say about us</p>
          </div>
          
          {clients.length === 0 ? (
            <div className="no-clients">No client testimonials available yet.</div>
          ) : (
            <div className="clients-grid">
              {clients.map((client) => (
                <div key={client._id} className="client-card">
                  <div className="quote-icon">"</div>
                  <p className="client-description">{client.description}</p>
                  <div className="client-info">
                    <img 
                      src={client.image || 'https://via.placeholder.com/100'} 
                      alt={client.name} 
                      className="client-image" 
                    />
                    <div className="client-details">
                      <h4 className="client-name">{client.name}</h4>
                      <p className="client-designation">{client.designation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">We'd love to hear from you</p>
          </div>
          
          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
          
          <form onSubmit={handleContactSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={contactForm.fullName}
                  onChange={(e) => setContactForm({...contactForm, fullName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={contactForm.mobileNumber}
                  onChange={(e) => setContactForm({...contactForm, mobileNumber: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  placeholder="Enter your city"
                  value={contactForm.city}
                  onChange={(e) => setContactForm({...contactForm, city: e.target.value})}
                  required
                />
              </div>
            </div>
            <button type="submit" className="submit-btn">
              Send Message
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M18 2L9 11M18 2L12 18L9 11M18 2L2 8L9 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2 className="newsletter-title">Subscribe to Our Newsletter</h2>
              <p className="newsletter-subtitle">Stay updated with our latest projects and news</p>
            </div>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-logo">
                <span className="logo-icon">⚡</span> Portfolio
              </h3>
              <p>Creating amazing digital experiences</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#clients">Clients</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Info</h4>
              <p>Email: info@portfolio.com</p>
              <p>Phone: +1 234 567 8900</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;