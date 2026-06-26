import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import type { Project } from '../components/ProjectCard';
import { Mail, MapPin, Send, ArrowRight } from 'lucide-react';
import { API_BASE_URL } from '../config';

interface Profile {
  name: string;
  title: string;
  bio: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  email_contact: string;
  resume_url: string;
}

export const Home: React.FC = () => {
  const [profile, setProfile] = useState<Profile>({
    name: 'Dinesh K',
    title: 'Full Stack Developer',
    bio: 'I am a passionate software developer specializing in building modern web applications, optimizing user experiences, and writing clean, maintainable code.',
    github_url: 'https://github.com',
    linkedin_url: 'https://linkedin.com',
    twitter_url: 'https://twitter.com',
    email_contact: 'dinesh.k@example.com',
    resume_url: '#'
  });
  const [projects, setProjects] = useState<Project[]>([]);
  
  // Form State
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; msg: string } | null>(null);

  useEffect(() => {
    // Fetch Profile
    fetch(`${API_BASE_URL}/profile`)
      .then(res => res.json())
      .then(data => {
        if (data.name) setProfile(data);
      })
      .catch(err => console.error('Error fetching profile:', err));

    // Fetch Projects
    fetch(`${API_BASE_URL}/projects`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProjects(data.slice(0, 2)); // show top 2 on home page
      })
      .catch(err => console.error('Error fetching projects:', err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ success: false, msg: 'Please fill in all required fields.' });
      return;
    }
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`${API_BASE_URL}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ success: true, msg: 'Message sent successfully! I will get back to you soon.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({ success: false, msg: data.message || 'Failed to send message.' });
      }
    } catch (err) {
      setStatus({ success: false, msg: 'Network error occurred. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <p className="hero-subtitle">Welcome to my universe</p>
          <h1 className="hero-title">
            Hy! I Am <br />
            <span className="hero-name">{profile.name}</span>
          </h1>
          <p className="hero-description">{profile.bio}</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Hire Me</a>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-bg-shapes"></div>
          {/* SVG/Placeholder profile image for beautiful branding */}
          <svg className="hero-image" viewBox="0 0 100 100" style={{ backgroundColor: 'var(--bg-secondary)', width: '300px', height: '300px' }}>
            <defs>
              <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="40" r="22" fill="url(#avatarGrad)" />
            <path d="M15 88 C15 65, 85 65, 85 88 Z" fill="url(#avatarGrad)" />
            <circle cx="50" cy="50" r="47" stroke="url(#avatarGrad)" strokeWidth="3" fill="none" strokeDasharray="5,5" />
          </svg>
        </div>
      </header>

      {/* Tech Stack Row */}
      <section className="tech-section">
        <h2 className="tech-title">Tech Stack</h2>
        <div className="tech-icons-grid">
          {/* HTML5 */}
          <div className="tech-icon-item">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M64 32l32 384 160 64 160-64 32-384H64zm291 144H205l-6-52h204l-15 152-132 40-132-40-8-88h52l4 40 84 24 84-24 10-100H152l-5-52H360l-5 50z" fill="#e34f26" />
            </svg>
            <span className="tech-icon-label">HTML5</span>
          </div>
          {/* CSS3 */}
          <div className="tech-icon-item">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M64 32l32 384 160 64 160-64 32-384H64zm291 144H205l-6-52h204l-15 152-132 40-132-40-8-88h52l4 40 84 24 84-24 10-100H152l-5-52H360l-5 50z" fill="#1572b6" />
            </svg>
            <span className="tech-icon-label">CSS3</span>
          </div>
          {/* JS */}
          <div className="tech-icon-item">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M0 0h512v512H0z" fill="#f7df1e" />
              <path d="M296 394c0 30-17 48-47 48-26 0-41-14-46-27l41-25c3 7 8 12 15 12 9 0 13-5 13-17v-120h48v129zm135-26c0 37-25 58-62 58-29 0-49-14-57-33l39-23c5 9 11 16 19 16 12 0 17-6 17-18v-8c-8 12-21 19-38 19-33 0-54-24-54-57s22-58 55-58c19 0 31 8 38 20v-15h46v158z" fill="#000000" />
            </svg>
            <span className="tech-icon-label">JavaScript</span>
          </div>
          {/* React */}
          <div className="tech-icon-item">
            <svg viewBox="-11.5 -10.23174 23 20.46348">
              <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
              <g stroke="#61dafb" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
            <span className="tech-icon-label">React</span>
          </div>
          {/* Database */}
          <div className="tech-icon-item">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M256 32C114.6 32 0 65.8 0 107.4v78.2c0 41.6 114.6 75.4 256 75.4s256-33.8 256-75.4v-78.2C512 65.8 397.4 32 256 32zm0 178.2c-108.4 0-192-23.8-192-50.6 0-26.8 83.6-50.6 192-50.6s192 23.8 192 50.6c0 26.8-83.6 50.6-192 50.6zM0 241v78.2c0 41.6 114.6 75.4 256 75.4s256-33.8 256-75.4V241c0 41.6-114.6 75.4-256 75.4S0 282.6 0 241zm0 132.8v78.2C0 493.6 114.6 512 256 512s256-18.4 256-52.8v-78.2c0 41.6-114.6 75.4-256 75.4S0 415.4 0 373.8z" fill="#007acc" />
            </svg>
            <span className="tech-icon-label">Database</span>
          </div>
          {/* Node.js */}
          <div className="tech-icon-item">
            <svg viewBox="0 0 512 512" fill="currentColor">
              <path d="M256 32L64 142.5v227L256 480l192-110.5v-227L256 32zm148 317.8L256 434.5l-148-84.7V179.2l148-84.7 148 84.7v170.6z" fill="#339933" />
            </svg>
            <span className="tech-icon-label">NodeJS</span>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section style={{ margin: '60px 0' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">A collection of items I\'ve crafted with lines of code.</p>
          </div>
          <Link to="/about" className="btn btn-secondary">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        {projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No projects added yet.</p>
        )}
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="contact-section">
        <div className="contact-info">
          <h2 className="section-title" style={{ marginBottom: '15px' }}>Let\'s Connect</h2>
          <p className="hero-description" style={{ marginBottom: '40px' }}>
            Have a project in mind or looking to hire? Fill out the form or reach out via email. I will respond within 24 hours.
          </p>
          <div className="contact-card glass">
            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <Mail size={22} />
              </div>
              <div>
                <h3 className="contact-item-title">Email</h3>
                <p className="contact-item-value">{profile.email_contact}</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-wrapper">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="contact-item-title">Location</h3>
                <p className="contact-item-value">Remote / Worldwide</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-card glass">
          <h3 className="timeline-title" style={{ marginBottom: '24px' }}>Send a Message</h3>
          
          {status && (
            <div className={`alert ${status.success ? 'alert-success' : 'alert-error'}`}>
              {status.msg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                className="form-control"
                placeholder="Enter message subject"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="form-label">Message *</label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                placeholder="Enter your message details..."
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Sending...' : (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  Send Message <Send size={16} />
                </span>
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
