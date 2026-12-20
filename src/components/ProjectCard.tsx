import { useEffect, useRef, useState } from 'react';
import { assetUrl, preview, previewQuery, projectUrl, type Asset, type Project } from '../content';
import { Settings, SizeControls, sizeLine, sizeStyle } from './PhotoSizing';

export function ProjectImage({ image, eager = false, className = '' }: {
  image: Asset; eager?: boolean; className?: string;
}) {
  return <img className={className} src={assetUrl(image.src)} width={image.width} height={image.height}
    alt={image.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />;
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Heading = featured ? 'h3' : 'h2';
  const { hero, title, cardPosition, folder } = project;
  const url = projectUrl(project) + previewQuery;
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const [size, setSize] = useState(project.sizes.card);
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
        <div className="project-image" ref={preview ? setFrame : undefined} style={sizeStyle(size)}>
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
            <strong>Cover size &amp; crop</strong>
            <SizeControls target={frame} size={size} change={setSize} />
            <label>
              {vertical ? 'Top' : 'Left'}
              <input type="range" min="0" max="100" value={position[vertical ? 1 : 0]}
                aria-label={'Crop position for ' + title} onChange={event => {
                  const value = event.currentTarget.valueAsNumber;
                  setPosition(vertical ? [position[0], value] : [value, position[1]]);
                }} />
              {vertical ? 'Bottom' : 'Right'}
            </label>
            <div className="preview-actions">
              <button type="button" onClick={() => { setPosition(cardPosition); setSize(project.sizes.card); }}>Reset</button>
              <a href={url}>Resize project photos →</a>
            </div>
            <Settings folder={folder} lines={'crop: ' + objectPosition + (size ? '\n' + sizeLine('card', size) : '')} />
          </div>
        ) : <a className="button primary" href={url}>View More</a>}
      </div>
    </article>
  );
}
