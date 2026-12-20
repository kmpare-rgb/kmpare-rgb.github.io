import { useEffect, useRef, useState } from 'react';
import { assetUrl, projectUrl, type Asset, type Project } from '../content';

export function ProjectImage({ image, eager = false, className = '' }: {
  image: Asset; eager?: boolean; className?: string;
}) {
  return <img className={className} src={assetUrl(image.src)} width={image.width} height={image.height}
    alt={image.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

const preview = new URLSearchParams(location.search).has('crop');

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Heading = featured ? 'h3' : 'h2';
  const { hero, title, cardPosition, folder } = project;
  const url = projectUrl(project);
  const image = useRef<HTMLImageElement>(null);
  const [position, setPosition] = useState(cardPosition);
  const [vertical, setVertical] = useState(true);
  const objectPosition = position.map(n => n + '%').join(' ');

  // Only one axis is clipped by object-fit: cover. It can change on resize.
  useEffect(() => {
    if (!preview) return;
    const photo = image.current!;
    function measure() {
      if (photo.naturalWidth) {
        setVertical(photo.naturalWidth * photo.clientHeight < photo.naturalHeight * photo.clientWidth);
      }
    }
    const resize = new ResizeObserver(measure);
    photo.addEventListener('load', measure);
    resize.observe(photo);
    return () => {
      photo.removeEventListener('load', measure);
      resize.disconnect();
    };
  }, []);

  return (
    <article className="project-card">
      <a className="project-image-link" href={url} aria-label={'View ' + title}>
        <div className="project-image">
          <img ref={image} src={assetUrl(hero.small ?? hero.src)} alt={hero.alt}
            loading="lazy" decoding="async" style={{ objectPosition }} />
        </div>
      </a>
      <div className="project-copy">
        <Heading><a href={url}>{title}</a></Heading>
        <div className="tags">{project.tools.map(t => <span key={t}>{t}</span>)}</div>
        <p>{project.summary}</p>
        {preview ? (
          <div className="crop-preview">
            <strong>Preview cover crop</strong>
            <label>
              {vertical ? 'Top' : 'Left'}
              <input type="range" min="0" max="100" value={position[vertical ? 1 : 0]}
                aria-label={'Crop position for ' + title} onChange={event => {
                  const value = event.currentTarget.valueAsNumber;
                  setPosition(vertical ? [position[0], value] : [value, position[1]]);
                }} />
              {vertical ? 'Bottom' : 'Right'}
            </label>
            <code>crop: {objectPosition}</code>
            <button type="button" disabled={position.every((n, i) => n === cardPosition[i])}
              onClick={() => setPosition(cardPosition)}>Reset</button>
            <p>To save, add or replace this line under <b>tools</b> in the{' '}
              <a href={'https://github.com/kmpare-rgb/kmpare-rgb.github.io/edit/main/public/work/' + folder + '/README.md'}
                target="_blank" rel="noopener noreferrer">project README</a> and commit the change.</p>
          </div>
        ) : <a className="button primary" href={url}>View More</a>}
      </div>
    </article>
  );
}
