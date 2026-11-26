import { Link, useParams } from 'react-router-dom';
import Panel from "../components/Panel";
import FunctionCards from "../components/FunctionCards";
import "../styles/ProjectDetail.css";
import { useTranslation, useLanguage } from "../i18n/useTranslation";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const t = useTranslation();
  const { language, setLanguage } = useLanguage();

  const staticProject = projects.find((p) => p.slug === slug);

  // Get project data from translations with fallback to static project data
  const rawTitle = t(`projects.${slug}.title`);
  const rawDesc = t(`projects.${slug}.description`);

  const hasTranslation = rawTitle !== `projects.${slug}.title` && rawDesc !== `projects.${slug}.description`;
  const projectTitle = hasTranslation ? rawTitle : staticProject?.title;
  const projectDescription = hasTranslation ? rawDesc : staticProject?.description;

  const projectExists = Boolean(projectTitle && projectDescription);
  const backLabel = t('projectDetail.backLink').replace(/^←\s*/, '');

  const backIcon = (
    <svg
      className="project-back-arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );

  if (!projectExists) {
    return (
      <main className="project-detail-page project-detail-not-found-page">
        <div className="panel project-not-found-panel">
          <Link to="/" className="project-back-btn">
            {backIcon}
            <span>{backLabel}</span>
          </Link>
          <h1 className="project-not-found-title">{t('projectDetail.notFoundTitle')}</h1>
          <p className="project-not-found-desc">{t('projectDetail.notFoundDescription')}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="project-detail-page">
      <header className="project-detail-topbar">
        <Link to="/" className="project-back-btn">
          {backIcon}
          <span>{backLabel}</span>
        </Link>

        <button
          onClick={() => setLanguage(language === 'en' ? 'pt' : 'en')}
          className="project-lang-btn"
          aria-label="Alternar idioma / Toggle language"
        >
          {language === 'en' ? (
            <img src="https://flagcdn.io/flags/4x3/us.svg" alt="USA" className="project-lang-flag" />
          ) : (
            <img src="https://flagcdn.io/flags/4x3/br.svg" alt="Brasil" className="project-lang-flag" />
          )}
          <span className="project-lang-code">{language.toUpperCase()}</span>
        </button>
      </header>

      <Panel
        id={slug}
        className={`project-detail-panel ${slug ?? ''}`}
        title={projectTitle ?? ''}
        category={t('navbar.projects') || 'Projetos'}
      >
        <p className="project-detail-description">{projectDescription}</p>

        {(staticProject?.liveUrl || staticProject?.repoUrl) && (
          <div className="project-detail-meta">
            {staticProject?.liveUrl && (
              <a
                href={staticProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-detail-live-btn"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
                </svg>
                <span>{t('projectDetail.visitSite')}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}

            {staticProject?.repoUrl && (
              <a
                href={staticProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-detail-repo-btn"
              >
                <span>{t('projectDetail.viewRepo')}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}
          </div>
        )}

        <FunctionCards slug={slug!} />
      </Panel>
    </main>
  );
}
