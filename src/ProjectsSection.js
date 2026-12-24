import React from 'react';
import { useTranslation } from 'react-i18next';
import useIntersectionObserver from './useIntersectionObserver';
import Reveal from './Reveal';
import './ProjectsSection.css';

import projectImage1 from './images/projects/infostream.webp';
import projectImage2 from './images/projects/grandeur.webp';
import projectImage3 from './images/projects/wealthwise.webp';
import projectImage4 from './images/projects/TriviaGame.webp';
import projectImage5 from './images/projects/careertrack.webp';

// To add or swap a project, edit this list. "featured" gives it a full-width row.
// Without an image, the words in "dialogue" (or the project name) fill the frame.
const projects = [
  {
    name: "Wealth Wise",
    featured: true,
    image: projectImage3,
    year: "2025",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Node.js", "Express", "Supabase", "JWT", "RESTful", "Cursor AI Code Editor"],
    website: "https://wealthwise-three.vercel.app/",
    description: "WealthWise_description"
  },
  {
    name: "CareerTrack Pro",
    featured: true,
    image: projectImage5,
    year: "2025",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "React-PDF/Renderer", "Supabase", "Gemini API", "Cursor AI Code Editor"],
    website: "https://careertrackpro.vercel.app/",
    description: "CareerTrackPro_description"
  },
  {
    name: "LinguaTalk",
    year: "2025",
    status: "in-development",
    dialogue: ["Hello!", "Bonjour !"],
    technologies: ["React", "Node.js", "Web Speech API", "Express", "MongoDB", "Tailwind CSS"],
    description: "LinguaTalk_description"
  },
  {
    name: "Info Stream",
    image: projectImage1,
    year: "2024",
    technologies: ["Java", "Android Studio", "REST API", "Material Design"],
    github: "https://github.com/Android-Final-Project/android_news_app/",
    description: "info_stream_description"
  },
  {
    name: "Grandeur",
    image: projectImage2,
    year: "2022",
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/brunnokenzokillaruna/grandeur/",
    website: "https://grandeur-roan.vercel.app/",
    description: "grandeur_description"
  },
  {
    name: "Trivia Quest",
    image: projectImage4,
    year: "2023",
    technologies: ["Python", "Tkinter", "SQLite", "JSON"],
    github: "https://github.com/brunnokenzokillaruna/TriviaQuizGame",
    description: "trivia_quest_description"
  }
];

const ProjectCard = ({ project }) => {
  const { t } = useTranslation();

  return (
    <Reveal as="article" className={`project-card ${project.featured ? 'featured' : ''}`}>
      <div className="project-preview">
        {project.image ? (
          <img
            src={project.image}
            alt={t('projectPreview', { name: project.name })}
            className="project-image"
            loading="lazy"
          />
        ) : (
          <div className="project-placeholder" aria-hidden="true">
            {(project.dialogue || [project.name]).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        )}
      </div>

      <div className="project-content">
        <header className="project-header">
          <h3 className="project-title">{project.name}</h3>
          <span className="project-year">{project.year}</span>
          {project.status === 'in-development' && (
            <span className="development-tag">{t('In development')}</span>
          )}
        </header>

        <p className="project-description">{t(project.description)}</p>
        <p className="project-tech">{project.technologies.join(', ')}</p>

        {(project.website || project.github) && (
          <div className="project-links">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link website"
                aria-label={`${t('Visit website')}: ${project.name}`}
              >
                {t('Visit website')}
                <span className="link-icon" aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link github"
                aria-label={`${t('View code')}: ${project.name}`}
              >
                <span className="link-icon" aria-hidden="true" />
                {t('View code')}
              </a>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
};

const ProjectsSection = () => {
  const { t } = useTranslation();
  const { elementRef, isVisible } = useIntersectionObserver();
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <section className="ProjectsSection" id="projects">
      <h2 ref={elementRef} className={`ProjectsTitle ${isVisible ? 'visible' : ''}`}>
        {t('FEATURED WORK')}
      </h2>

      <div className="projects-container">
        <div className="projects-featured">
          {featured.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
        <div className="projects-grid">
          {others.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
