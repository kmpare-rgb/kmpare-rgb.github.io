import { assetUrl } from '../content';
import { profile } from '../content/profile';

export function Resume() {
  const version = '?v=0cc115e8';
  const pdfUrl = assetUrl(profile.resume) + version;
  return (
    <section className="container page-content resume-page">
      <h1>Resume</h1>
      <a className="resume-preview" href={pdfUrl} target="_blank"
        rel="noreferrer" aria-label="Open Kalen Pare’s resume PDF">
        <img src={assetUrl('resume-page-1.webp') + version} width="1836" height="2376"
          alt="Kalen Pare’s resume with University of Alberta education, experience at RoBIM Technologies Inc., fixed-jaw gripper and BLDC motor projects, and technical skills" />
      </a>
      <a className="resume-fallback" href={pdfUrl} target="_blank" rel="noreferrer">
        Open PDF in a new tab
      </a>
    </section>
  );
}
