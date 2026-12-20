import { assetUrl, preview, projects } from '../content';
import { ProjectCard } from '../components/ProjectCard';

export function Projects() {
  return (
    <div className="container page-content">
      <h1>Projects</h1>
      {preview && <div className="preview-intro">
        <strong>Photo preview</strong> Adjust covers here or open a project to resize its photos.
        <a href={assetUrl('projects/')}>Exit preview</a>
      </div>}
      <div className="projects-grid">
        {projects.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  );
}
