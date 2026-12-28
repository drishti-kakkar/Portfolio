import React, { useEffect } from 'react';
import { X, ExternalLink, Github, Calendar, CheckCircle2, Cpu, Code2, Sparkles } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header Media */}
        <div className="modal-header-media">
          {project.image ? (
            <img src={project.image} alt={project.title} className="modal-image" />
          ) : (
            <div className="modal-image-placeholder">
              {project.icon || <Cpu size={48} />}
            </div>
          )}
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
          <div className="modal-badge">{project.category || 'Featured Project'}</div>
        </div>

        {/* Content Body */}
        <div className="modal-body">
          <div className="modal-meta-row">
            <span className="modal-date">
              <Calendar size={14} /> {project.date}
            </span>
          </div>

          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-subtitle">{project.subtitle || project.desc}</p>

          <hr className="modal-divider" />

          {/* Long Description / Features */}
          <div className="modal-section">
            <h4 className="modal-section-title">
              <Sparkles size={16} /> Overview & Key Features
            </h4>
            <p className="modal-long-desc">{project.longDesc || project.desc}</p>

            {project.features && (
              <ul className="modal-features-list">
                {project.features.map((feat, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="modal-feature-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Tech Stack */}
          <div className="modal-section">
            <h4 className="modal-section-title">
              <Code2 size={16} /> Technologies Used
            </h4>
            <div className="modal-tech-grid">
              {project.tech.map((t, idx) => (
                <span key={idx} className="modal-tech-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="modal-actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-filled"
              >
                <Github size={16} /> View GitHub Source
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <ExternalLink size={16} /> Live Application
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
