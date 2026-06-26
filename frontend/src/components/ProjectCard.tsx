import React from 'react';
import { ExternalLink } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string;
  image_url?: string;
  demo_url?: string;
  repo_url?: string;
}

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const tagsList = project.tags ? project.tags.split(',').map(t => t.trim()).filter(Boolean) : [];

  return (
    <div className="project-card">
      <div className="project-img-wrapper">
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="project-img" />
        ) : (
          <div className="project-img-placeholder">
            {project.title.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div className="project-body">
        {tagsList.length > 0 && (
          <div className="project-tags">
            {tagsList.map((tag, idx) => (
              <span key={idx} className="project-tag">{tag}</span>
            ))}
          </div>
        )}
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        
        {(project.repo_url || project.demo_url) && (
          <div className="project-footer">
            {project.repo_url && (
              <a href={project.repo_url} target="_blank" rel="noopener noreferrer" className="project-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                  <path d="M9 18c-4.51 2-5-2-7-2"/>
                </svg>
                Code
              </a>
            )}
            {project.demo_url && (
              <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="project-link">
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
