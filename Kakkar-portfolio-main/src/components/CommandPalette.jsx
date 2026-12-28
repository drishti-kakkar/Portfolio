import React, { useState, useEffect } from 'react';
import { Search, X, User, Briefcase, Code, Award, Mail, FileText, Sun, Moon, ArrowRight } from 'lucide-react';

const CommandPalette = ({ isOpen, onClose, onSelectSection, onToggleTheme, theme }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        isOpen ? onClose() : null;
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const downloadCv = () => {
    const a = document.createElement('a');
    a.href = '/drishti-cv.pdf';
    a.download = 'Drishti_Kakkar_CV.pdf';
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const options = [
    { id: 'about', label: 'Go to About Section', icon: <User size={16} />, type: 'Navigation', action: () => onSelectSection('#about') },
    { id: 'experience', label: 'Go to Experience & Leadership', icon: <Briefcase size={16} />, type: 'Navigation', action: () => onSelectSection('#experience') },
    { id: 'projects', label: 'Go to Portfolio Projects', icon: <Code size={16} />, type: 'Navigation', action: () => onSelectSection('#projects') },
    { id: 'skills', label: 'Go to Technical Skills', icon: <Code size={16} />, type: 'Navigation', action: () => onSelectSection('#skills') },
    { id: 'certifications', label: 'Go to Trophy Room & Certifications', icon: <Award size={16} />, type: 'Navigation', action: () => onSelectSection('#certifications') },
    { id: 'contact', label: 'Go to Contact Form', icon: <Mail size={16} />, type: 'Navigation', action: () => onSelectSection('#contact') },
    { id: 'resume', label: 'Download Résumé / CV (PDF)', icon: <FileText size={16} />, type: 'Download', action: downloadCv },
    { id: 'theme', label: `Switch to ${theme === 'light' ? 'Dark Midnight' : 'Pristine White'} Theme`, icon: theme === 'light' ? <Moon size={16} /> : <Sun size={16} />, type: 'Preference', action: onToggleTheme },
  ];

  const filteredOptions = options.filter(opt =>
    opt.label.toLowerCase().includes(query.toLowerCase()) ||
    opt.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="cmd-backdrop" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-header">
          <Search size={18} className="cmd-search-icon" />
          <input
            type="text"
            className="cmd-input"
            placeholder="Type a command or search section (e.g., Projects, Download CV, Theme)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <button className="cmd-close-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((item) => (
              <button
                key={item.id}
                className="cmd-item"
                onClick={() => {
                  item.action();
                  onClose();
                }}
              >
                <div className="cmd-item-left">
                  <span className="cmd-item-icon">{item.icon}</span>
                  <span className="cmd-item-label">{item.label}</span>
                </div>
                <div className="cmd-item-right">
                  <span className="cmd-item-type">{item.type}</span>
                  <ArrowRight size={14} className="cmd-item-arrow" />
                </div>
              </button>
            ))
          ) : (
            <div className="cmd-empty">No commands matching "{query}"</div>
          )}
        </div>

        <div className="cmd-footer">
          <span>Use <strong>ESC</strong> to exit</span>
          <span>Tip: Press <strong>Ctrl+K</strong> anytime</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
