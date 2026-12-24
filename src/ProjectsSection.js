import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import useIntersectionObserver from './useIntersectionObserver';
import usePanelStack from './usePanelStack';
import './ProjectsSection.css';

import projectImage1 from './images/projects/infostream.webp';
import projectImage2 from './images/projects/grandeur.webp';
import projectImage3 from './images/projects/wealthwise.webp';
import projectImage4 from './images/projects/TriviaGame.webp';
import projectImage5 from './images/projects/careertrack.webp';

// To add or swap a project, edit this list. Each one fills the screen with its own colors:
// "background" is the panel and "ink" the text on it.
// Without an image, the words in "dialogue" (or the project name) fill the frame.
const projects = [
  {
    name: "Wealth Wise",
    background: "#1F2B26",
    ink: "#EAE3D7",
    image: projectImage3,
    year: "2025",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Node.js", "Express", "Supabase", "JWT", "RESTful", "Cursor AI Code Editor"],
    website: "https://wealthwise-three.vercel.app/",
    description: "WealthWise_description"
  },
  {
    name: "CareerTrack Pro",
    background: "#8F4529",
    ink: "#EAE3D7",
    image: projectImage5,
    year: "2025",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "React-PDF/Renderer", "Supabase", "Gemini API", "Cursor AI Code Editor"],
    website: "https://careertrackpro.vercel.app/",
    description: "CareerTrackPro_description"
  },
  {
    name: "LinguaTalk",
    background: "#A89777",
    ink: "#1A1A1A",
    year: "2025",
    status: "in-development",
    dialogue: ["Hello!", "Bonjour !"],
    technologies: ["React", "Node.js", "Web Speech API", "Express", "MongoDB", "Tailwind CSS"],
    description: "LinguaTalk_description"
  },
  {
    name: "Info Stream",
    background: "#C9CBD3",
    ink: "#1A1A1A",
    image: projectImage1,
    year: "2024",
    technologies: ["Java", "Android Studio", "REST API", "Material Design"],
    github: "https://github.com/Android-Final-Project/android_news_app/",
    description: "info_stream_description"
  },
  {
    name: "Grandeur",
    background: "#2B2E39",
    ink: "#EAE3D7",
    image: projectImage2,
    year: "2022",
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    github: "https://github.com/brunnokenzokillaruna/grandeur/",
    website: "https://grandeur-roan.vercel.app/",
    description: "grandeur_description"
  },
  {
    name: "Trivia Quest",
    background: "#EAE3D7",
    ink: "#1A1A1A",
    image: projectImage4,
    year: "2023",
    technologies: ["Python", "Tkinter", "SQLite", "JSON"],
    github: "https://github.com/brunnokenzokillaruna/TriviaQuizGame",
    description: "trivia_quest_description"
  }
];

const ProjectPanel = ({ project }) => {
  const { t } = useTranslation();
  const words = project.name.split(' ');

  // The name is sized from its length, so a longer or shorter one still spans the screen
  const style = {
    '--panel-bg': project.background,
    '--panel-ink': project.ink,
    '--name-length': project.name.length,
    '--word-length': Math.max(...words.map((word) => word.length)),
  };
  const name = words.map((word, index) => <span key={index}>{word} </span>);

  return (
    <article className="project-panel" style={style}>
      <div className="panel-stage">
        <h3 className="panel-name">{name}</h3>

        <div className="panel-frame">
          {project.image ? (
            <img
              src={project.image}
              alt={t('projectPreview', { name: project.name })}
              className="panel-image"
              loading="lazy"
            />
          ) : (
            <div className="panel-placeholder" aria-hidden="true">
              {(project.dialogue || [project.name]).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          )}
          {/* The same name, outlined, where it crosses the image */}
          <div className="panel-name outlined" aria-hidden="true">{name}</div>
        </div>
      </div>

      <div className="panel-details">
        <div className="panel-text">
          <p className="panel-description">{t(project.description)}</p>
          <p className="panel-tech">{project.technologies.join(', ')}</p>
        </div>

        <div className="panel-side">
          <p className="panel-year">
            {project.year}
            {project.status === 'in-development' && (
              <span className="panel-status">{t('In development')}</span>
            )}
          </p>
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
      </div>
    </article>
  );
};

const ProjectsSection = () => {
  const { t } = useTranslation();
  const { elementRef, isVisible } = useIntersectionObserver();
  const stackRef = useRef(null);
  usePanelStack(stackRef);

  return (
    <section className="ProjectsSection" id="projects">
      <h2 ref={elementRef} className={`ProjectsTitle ${isVisible ? 'visible' : ''}`}>
        {t('FEATURED WORK')}
      </h2>

      <div className="project-stack" ref={stackRef}>
        {projects.map((project) => <ProjectPanel key={project.name} project={project} />)}
      </div>
    </section>
  );
};

export default ProjectsSection;
