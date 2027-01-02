import { assetUrl } from '../content';
import { profile } from '../content/profile';

export function Resume() {
  return (
    <section className="container page-content resume-page">
      <h1>Resume</h1>
      <a className="resume-preview" href={assetUrl(profile.resume)} target="_blank"
        rel="noreferrer" aria-label="Open Kalen Pare’s resume PDF">
        <img src={assetUrl('resume-page-1.webp?v=16eed6de')} width="1836" height="2376"
          alt="Kalen Pare’s resume with University of Alberta education, experience at RoBIM Technologies Inc., fixed-jaw gripper and BLDC motor projects, and technical skills" />
      </a>
      <a className="resume-fallback" href={assetUrl(profile.resume)} target="_blank" rel="noreferrer">
        Open PDF in a new tab
      </a>
    </section>
  );
}
