import React, { useEffect, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import type { Project } from '../components/ProjectCard';
import { Briefcase, GraduationCap } from 'lucide-react';
import { API_BASE_URL } from '../config';

export const About: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/projects`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProjects(data);
      })
      .catch(err => console.error('Error fetching projects:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">About Me & Works</h1>
          <p className="section-subtitle">A journey of coding, learning, and creating products.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px', margin: '40px 0' }}>
        <div>
          <h2 className="timeline-title" style={{ marginBottom: '15px' }}>My Biography</h2>
          <p className="hero-description">
            I am a software engineer specializing in building premium full-stack web applications. I love writing clean, maintainable code, building responsive interfaces, and designing optimized backend architectures. In addition to client work, I write technical articles to share programming tips with the developer community.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <section style={{ margin: '60px 0' }}>
        <h2 className="section-title" style={{ marginBottom: '40px', textAlign: 'center', width: 'fit-content', margin: '0 auto 40px' }}>Experience & Education</h2>
        <div className="timeline">
          {/* Item 1 */}
          <div className="timeline-item timeline-item-left">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-date">2024 - Present</div>
              <h3 className="timeline-title">Senior Full Stack Engineer</h3>
              <div className="timeline-subtitle" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Briefcase size={14} /> Freelance & Agency Projects
              </div>
              <p className="timeline-desc">
                Leading development of responsive React + Express web apps. Integrating secure payments via Stripe and setting up lightweight databases with SQLite and MongoDB.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="timeline-item timeline-item-right">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-date">2021 - 2024</div>
              <h3 className="timeline-title">Software Developer</h3>
              <div className="timeline-subtitle" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Briefcase size={14} /> Tech Innovators Inc.
              </div>
              <p className="timeline-desc">
                Developed and optimized customer dashboards. Collaborated with designers to build modular UI design systems using vanilla CSS and styled components.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="timeline-item timeline-item-left">
            <div className="timeline-dot"></div>
            <div className="timeline-card">
              <div className="timeline-date">2017 - 2021</div>
              <h3 className="timeline-title">Bachelor of Science in Computer Science</h3>
              <div className="timeline-subtitle" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <GraduationCap size={14} /> University of Technology
              </div>
              <p className="timeline-desc">
                Completed major course studies in Algorithms, Database Systems, Web Engineering, and Software Design Patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section style={{ margin: '60px 0' }}>
        <h2 className="section-title" style={{ marginBottom: '45px' }}>All Projects</h2>
        {loading ? (
          <p>Loading projects...</p>
        ) : projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No projects available.</p>
        )}
      </section>
    </div>
  );
};
