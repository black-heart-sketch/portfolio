import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <a href={project.html_url} target="_blank" rel="noopener noreferrer">
        {project.imageUrl && <img src={project.imageUrl} alt={project.name} />}
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </a>
    </div>
  );
};

export default ProjectCard;