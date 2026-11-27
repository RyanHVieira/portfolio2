import { useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import Panel from "./Panel";
import "../styles/CardHolder.css";
import { useTranslation } from "../i18n/useTranslation";

interface Project {
  title: string;
  description: string;
  image: string;
  slug: string;
  repoUrl?: string;
}

interface ProjectHolderProps {
  projects: Project[];
}

export default function ProjectHolder({ projects }: ProjectHolderProps) {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const t = useTranslation();

  const resetInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setActive((current) => (current + 1) % projects.length);
    }, 8000);
  };

  useEffect(() => {
    resetInterval();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [projects.length]);

  return (
    <Panel id="projects" className="project-panel" title="" category={t('navbar.projects')}>
      <div className="project-holder-track">
        {projects.map((project, index) => {
          const offset = (index - active + projects.length) % projects.length;
          let position = "hidden";
          if (offset === 0) position = "center";
          else if (offset === 1) position = "right";
          else if (offset === projects.length - 1) position = "left";
          const localizedTitle = t(`projects.${project.slug}.title`) || project.title;
          const localizedDescription = t(`projects.${project.slug}.description`) || project.description;

          const localizedProject = {
            ...project,
            title: localizedTitle,
            description: localizedDescription
          };

          return (
            <div
              key={project.slug}
              className={`project-holder-card ${position}`}
              onClick={() => {
                if (position !== "center") {
                  setActive(index);
                  resetInterval();
                }
              }}
            >
              <ProjectCard {...localizedProject} isActive={position === "center"} />
            </div>
          );
        })}
      </div>
      <div className="project-holder-dots">
        {projects.map((project, index) => {
          const localizedTitle = t(`projects.${project.slug}.title`) || project.title;
          return (
            <button key={project.slug} className={index === active ? "active" : ""} onClick={() => {
              setActive(index); resetInterval();}} aria-label={`Mostrar ${localizedTitle}`}
            />
          );
        })}
      </div>
    </Panel>
  );
}