import React, { useState } from 'react';
import { Github, GitCommit, GitPullRequest, Star, ExternalLink, Calendar, Code2 } from 'lucide-react';

const GitHubGraph = () => {
  // 52-week contribution heat map mockup representing 900+ commits
  const weeks = 52;
  const daysPerWeek = 7;

  // Generate deterministic activity matrix
  const generateHeatmapData = () => {
    const data = [];
    for (let w = 0; w < weeks; w++) {
      const weekDays = [];
      for (let d = 0; d < daysPerWeek; d++) {
        // Higher activity pattern simulation
        const rand = (Math.sin(w * 0.7 + d) + 1) / 2;
        let level = 0;
        if (rand > 0.75) level = 4;
        else if (rand > 0.5) level = 3;
        else if (rand > 0.3) level = 2;
        else if (rand > 0.15) level = 1;
        weekDays.push({ count: level * 3 + Math.floor(Math.random() * 3), level });
      }
      data.push(weekDays);
    }
    return data;
  };

  const [heatmap] = useState(generateHeatmapData);

  const getLevelColor = (level) => {
    switch (level) {
      case 4: return '#4f46e5'; // Deep Indigo
      case 3: return '#6366f1';
      case 2: return '#818cf8';
      case 1: return '#c7d2fe';
      default: return 'rgba(226, 232, 240, 0.5)';
    }
  };

  return (
    <div className="github-graph-card">
      <div className="github-card-header">
        <div className="github-header-left">
          <div className="github-icon-badge">
            <Github size={22} />
          </div>
          <div>
            <h3>GitHub Engineering Activity</h3>
            <p>@drishti-kakkar • 900+ Commits in 2025–2026</p>
          </div>
        </div>

        <a
          href="https://github.com/drishti-kakkar"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline btn-sm"
        >
          <span>View Profile</span>
          <ExternalLink size={14} />
        </a>
      </div>

      {/* GitHub Key Metrics Bar */}
      <div className="github-metrics-row">
        <div className="gh-metric-item">
          <GitCommit size={16} className="gh-icon" />
          <div>
            <span className="gh-val">900+</span>
            <span className="gh-lbl">Total Commits</span>
          </div>
        </div>

        <div className="gh-metric-item">
          <Code2 size={16} className="gh-icon" />
          <div>
            <span className="gh-val">15+</span>
            <span className="gh-lbl">Repositories</span>
          </div>
        </div>

        <div className="gh-metric-item">
          <Star size={16} className="gh-icon" />
          <div>
            <span className="gh-val">12+</span>
            <span className="gh-lbl">Stars & Forks</span>
          </div>
        </div>

        <div className="gh-metric-item">
          <GitPullRequest size={16} className="gh-icon" />
          <div>
            <span className="gh-val">28</span>
            <span className="gh-lbl">Pull Requests</span>
          </div>
        </div>
      </div>

      {/* 52-Week Contribution Matrix */}
      <div className="heatmap-container">
        <div className="heatmap-matrix">
          {heatmap.map((week, wIdx) => (
            <div className="heatmap-column" key={wIdx}>
              {week.map((day, dIdx) => (
                <div
                  key={dIdx}
                  className="heatmap-cell"
                  style={{ backgroundColor: getLevelColor(day.level) }}
                  title={`${day.count} contributions on week ${wIdx + 1}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="heatmap-legend">
        <span>Less</span>
        <div className="legend-cells">
          <div className="heatmap-cell" style={{ backgroundColor: 'rgba(226, 232, 240, 0.5)' }} />
          <div className="heatmap-cell" style={{ backgroundColor: '#c7d2fe' }} />
          <div className="heatmap-cell" style={{ backgroundColor: '#818cf8' }} />
          <div className="heatmap-cell" style={{ backgroundColor: '#6366f1' }} />
          <div className="heatmap-cell" style={{ backgroundColor: '#4f46e5' }} />
        </div>
        <span>More</span>
      </div>
    </div>
  );
};

export default GitHubGraph;
