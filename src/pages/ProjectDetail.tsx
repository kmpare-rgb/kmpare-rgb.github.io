import { useEffect, useRef, useState } from 'react';
import { projects, assetUrl, projectUrl, type Asset, type Project } from '../content';

function LoopVideo({ clip }: { clip: Asset }) {
  const player = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = player.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let pausedByViewer = false;
    function sync() {
      if (!visible || document.hidden || motion.matches) video.pause();
      else if (!pausedByViewer) void video.play().catch(() => { /* Controls stay available. */ });
    }
    function onPause() {
      if (visible && !document.hidden && !motion.matches && video.paused) pausedByViewer = true;
    }
    function onPlay() { pausedByViewer = false; }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    video.addEventListener('pause', onPause);
    video.addEventListener('play', onPlay);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      video.removeEventListener('pause', onPause);
      video.removeEventListener('play', onPlay);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, []);
  return (
    <video ref={player} src={assetUrl(clip.src)} aria-label={clip.alt}
      poster={clip.poster ? assetUrl(clip.poster) : undefined}
      muted loop playsInline controls preload={clip.poster ? 'none' : 'metadata'}>
      <a href={assetUrl(clip.src)}>Open video</a>
    </video>
  );
}

const ids = ['task', 'process', 'results'];

export function ProjectDetail({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<Asset>();
  function photo(image: Asset, cover = false) {
    return (
      <button key={image.src} className="story-photo" aria-label={'Enlarge ' + image.alt}
        onClick={() => { setZoom(image); viewer.current?.showModal(); }}>
        <img src={assetUrl(image.small ?? image.src)} alt={image.alt}
          decoding="async" loading={cover ? 'eager' : 'lazy'} fetchPriority={cover ? 'high' : 'auto'} />
      </button>
    );
  }

  return (
    <article className="container page-content story">
      <a className="story-back" href={assetUrl('projects/')}>← All projects</a>
      <header className="story-header">
        <div>
          <p className="story-category">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="story-intro">{project.summary}</p>
          <div className="tags">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
        </div>
        {photo(project.hero, true)}
      </header>
      <nav className="story-nav" aria-label="On this page">
        {project.sections.map((s, i) => <a key={ids[i]} href={'#' + ids[i]}>{s.title}</a>)}
      </nav>
      {project.sections.map((section, i) => (
        <section className="story-section" key={ids[i]} id={ids[i]}>
          <h2>{section.title}</h2>
          {section.rows.map(({ heading, copy, media, stack }, j) => {
            const stacked = stack && media.every(asset => !asset.video);
            const split = copy.length > 0 && (stacked || (media.length === 1 && !media[0].video));
            return (
              <div className={split ? 'story-row paired' : 'story-row'} key={j}>
                {(heading || copy.length > 0) && (
                  <div className="story-copy">
                    {heading && <h3>{heading}</h3>}
                    {copy.map((block, k) => Array.isArray(block)
                      ? <ul key={k}>{block.map((item, n) => <li key={n}>{item}</li>)}</ul>
                      : <p key={k}>{block}</p>)}
                  </div>
                )}
                {media.length > 0 && (
                  <div className={stacked ? 'story-media stacked' : 'story-media'}>
                    {media.map(asset => asset.video
                      ? <LoopVideo key={asset.src} clip={asset} />
                      : photo(asset))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      ))}
      <dialog ref={viewer} className="story-viewer" aria-label="Enlarged project image"
        onClose={() => setZoom(undefined)} onClick={() => viewer.current?.close()}>
        <button aria-label="Close image" type="button">×</button>
        {zoom && <img src={assetUrl(zoom.src)} alt={zoom.alt} />}
      </dialog>
      <a className="story-next" href={projectUrl(next)}>
        <span>Next project</span>
        <strong>{next.title} <span aria-hidden="true">↗</span></strong>
      </a>
    </article>
  );
}
