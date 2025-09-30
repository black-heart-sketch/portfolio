import React, { useState, useEffect } from 'react';
import { parseReadmeForImage } from './utils';
import ProjectCard from './components/ProjectCard';

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('https://api.github.com/users/black-heart-sketch/repos')
      .then(response => response.json())
      .then(repos => {
        Promise.all(repos.map(repo =>
          fetch(`https://api.github.com/repos/black-heart-sketch/${repo.name}/readme`)
            .then(response => response.json())
            .then(readme => {
              if (readme.content) {
                const readmeContent = atob(readme.content);
                const imageUrl = parseReadmeForImage(readmeContent, repo);
                return { ...repo, imageUrl };
              }
              return { ...repo, imageUrl: null };
            })
            .catch(() => ({ ...repo, imageUrl: null }))
        )).then(projectsWithImages => {
          setProjects(projectsWithImages);
        });
      })
      .catch(error => console.error('Error fetching repositories:', error));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Portfolio</h1>
        <a
          href="https://github.com/black-heart-sketch"
          target="_blank"
          rel="noopener noreferrer"
        >
          View My GitHub Profile
        </a>
      </header>
      <main>
        <div className="project-list">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;