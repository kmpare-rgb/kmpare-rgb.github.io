import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { projects, assetUrl, preview, previewQuery, projectUrl, type Asset, type Project, type ProjectMedia, type PhotoSize } from '../content';
import { measuredWidth, Settings, SizeControls, sizeLine, sizeStyle } from '../components/PhotoSizing';

// Render the supported inline Markdown without injecting HTML.
function renderInline(text: string, allowLinks = true): ReactNode[] {
  const pattern = /`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*\*([^*\n]+)\*\*\*|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
  const result: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index!;
    if (index > end) result.push(text.slice(end, index));
    const [, code, label, url, boldItalic, bold, italic] = match;
    if (code !== undefined) result.push(createElement('code', { key: index }, code));
    else if (label !== undefined) {
      // Accept ordinary links and internal paths; reject executable/ambiguous URLs.
      const safe = !/[\u0000-\u0020\u007f\\]/.test(url) && !url.startsWith('//') &&
        (!/^[a-z][a-z\d+.-]*:/i.test(url) || /^(https?:\/\/|mailto:|tel:)/i.test(url));
      if (allowLinks && safe) {
        const href = url.startsWith('/') ? assetUrl(url) : url;
        result.push(createElement('a', { key: index, href }, renderInline(label, false)));
      } else result.push(match[0]);
    } else if (boldItalic !== undefined) {
      result.push(createElement('strong', { key: index }, createElement('em', null, renderInline(boldItalic, allowLinks))));
    } else if (bold !== undefined) {
      result.push(createElement('strong', { key: index }, renderInline(bold, allowLinks)));
    } else if (italic !== undefined) {
      result.push(createElement('em', { key: index }, renderInline(italic, allowLinks)));
    }
    end = index + match[0].length;
  }
  if (end < text.length) result.push(text.slice(end));
  return result;
}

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

type GalleryProps = {
  slides: ProjectMedia[];
  photo: (image: ProjectMedia, cover: boolean, group: ProjectMedia[]) => ReactNode;
  clearSelection: () => void;
  report?: boolean;
  label?: string;
};

function Gallery({ slides, photo, clearSelection, report = false, label = 'Project gallery' }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const current = slides[index];
  const count = slides.length;
  const strip = useRef<HTMLDivElement>(null);
  const scrollBar = useRef<HTMLInputElement>(null);
  const extra = Math.max(0, count - 7);

  function syncScrollBar() {
    const row = strip.current;
    if (!row || !scrollBar.current) return;
    const distance = row.scrollWidth - row.clientWidth;
    if (distance > 0) scrollBar.current.valueAsNumber = Math.round(extra * row.scrollLeft / distance);
  }

  function scrollToThumbnail(start: number) {
    const row = strip.current;
    if (row && extra) row.scrollLeft = (row.scrollWidth - row.clientWidth) * start / extra;
  }

  function show(i: number) {
    clearSelection();
    const target = (i + count) % count;
    setIndex(target);

    // Keep the active thumbnail visible without scrolling the whole page.
    const row = strip.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const frame = row.getBoundingClientRect();
    const thumb = row.children[target].getBoundingClientRect();
    if (thumb.left < frame.left) row.scrollBy({ left: thumb.left - frame.left });
    else if (thumb.right > frame.right) row.scrollBy({ left: thumb.right - frame.right });
  }

  return (
    <figure className={report ? 'report-gallery' : 'gallery'} aria-label={label}>
      <div className="gallery-stage">
        {current.video ? <LoopVideo key={current.src} clip={current} /> : photo(current, !report, report ? slides : [])}
      </div>
      <figcaption className="gallery-controls">
        {count > 1 && <button type="button" aria-label="Previous image or video" onClick={() => show(index - 1)}>←</button>}
        <span aria-live="polite" aria-atomic="true">{current.alt}</span>
        {count > 1 && <button type="button" aria-label="Next image or video" onClick={() => show(index + 1)}>→</button>}
      </figcaption>
      {!report && count > 1 && (
        <div className={extra ? 'gallery-strip scrollable' : 'gallery-strip'} ref={strip}
          role="group" aria-label="Gallery thumbnails" onScroll={syncScrollBar}>
          {slides.map((slide, i) => (
            <button type="button" key={slide.src} aria-label={'Show ' + slide.alt}
              aria-pressed={i === index} onClick={() => show(i)}>
              {(!slide.video || slide.poster) &&
                <img alt="" src={assetUrl(slide.poster || slide.small || slide.src)} decoding="async" loading="lazy" />}
              {slide.video && <span aria-hidden="true">▶</span>}
            </button>
          ))}
        </div>
      )}
      {!report && extra > 0 && (
        <input type="range" aria-label="Scroll thumbnails" className="gallery-scroll" ref={scrollBar}
          min={0} max={extra} defaultValue={0}
          style={{ '--handle': (700 / count) + '%' } as CSSProperties}
          onChange={event => scrollToThumbnail(event.currentTarget.valueAsNumber)} />
      )}
    </figure>
  );
}

function ProjectOverview({ project, photo, clearSelection }: Pick<GalleryProps, 'photo' | 'clearSelection'> & { project: Project }) {
  const { highlights, hero, sections, brief } = project;
  const extras = brief ? sections.flatMap(s => s.rows.flatMap(row => row.media)) : [];
  const slides = [...highlights.media, hero, ...extras]
    .filter((item, i, all) => all.findIndex(a => a.src === item.src) === i);
  return (
    <header className="overview">
      <div className="overview-title">
        <p className="story-category">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="story-intro">{highlights.intro || project.summary}</p>
      </div>
      <Gallery slides={slides} photo={photo} clearSelection={clearSelection} />
      <div className="overview-details">
        <dl>
          {highlights.items.map(({ label, text }) => (
            <div key={label}><dt>{label}</dt><dd>{renderInline(text)}</dd></div>
          ))}
        </dl>
      </div>
    </header>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  // Keep existing links to the task, start of the process and final results.
  const ids = project.sections.map((_, i) => {
    if (i === 0) return 'task';
    if (i === 1) return 'process';
    if (i === project.sections.length - 1) return 'results';
    return 'section-' + (i + 1);
  });
  const position = projects.indexOf(project);
  const previous = projects[(position + projects.length - 1) % projects.length];
  const next = projects[(position + 1) % projects.length];
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState<Asset>();
  const [selected, select] = useState<{ photo: ProjectMedia; group: ProjectMedia[]; button: HTMLButtonElement }>();
  const [sizes, setSizes] = useState(project.sizes);
  const current = selected?.photo.name;
  const lines = Object.entries(sizes)
    .filter(([name, size]) => name !== 'card' && size !== project.sizes[name])
    .map(([name, size]) => sizeLine(name, size)).join('\n');

  function update(name: string, size?: PhotoSize) {
    const nextSizes = { ...sizes };
    if (size) nextSizes[name] = size;
    else delete nextSizes[name];
    setSizes(nextSizes);
  }

  function matchWidths() {
    if (!selected) return;
    const { button, photo, group } = selected;
    const width = sizes[photo.name]?.width ?? measuredWidth(button);
    const nextSizes = { ...sizes };
    for (const item of group) {
      if (!item.video) nextSizes[item.name] = { ...sizes[item.name], width };
    }
    setSizes(nextSizes);
  }

  function photo(image: ProjectMedia, cover = false, group: ProjectMedia[] = []) {
    const size = sizes[image.name];
    return (
      <span key={image.src} className="photo-slot">
        <button className={'story-photo' + (size ? ' sized' : '')}
          style={sizeStyle(size)} aria-label={(preview ? 'Resize ' : 'Enlarge ') + image.alt}
          aria-pressed={preview ? current === image.name : undefined}
          onClick={e => {
            if (preview) select({ photo: image, group, button: e.currentTarget });
            else { setZoom(image); viewer.current?.showModal(); }
          }}>
          <img src={assetUrl(image.small ?? image.src)} alt={image.alt}
            decoding="async" loading={cover ? 'eager' : 'lazy'} fetchPriority={cover ? 'high' : 'auto'} />
          {preview && <span className="resize-label">Resize</span>}
        </button>
      </span>
    );
  }

  const notes = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function followLink() {
      const target = document.getElementById(location.hash.slice(1));
      if (target && notes.current?.contains(target)) {
        notes.current.open = true;
        target.scrollIntoView();
      }
    }
    followLink();
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  }, []);

  const report = (
    <>
      <nav className="story-nav" aria-label="On this page">
        {project.sections.map((s, i) => <a key={ids[i]} href={'#' + ids[i]}>{s.title}</a>)}
      </nav>
      {project.sections.map((section, i) => (
        <section className="story-section" key={ids[i]} id={ids[i]}>
          <h2>{section.title}</h2>
          {section.rows.map(({ heading, headingLevel, copy, media, stack }, j) => {
            const Heading = headingLevel === 4 ? 'h4' : 'h3';
            const gallery = !project.brief && media.length > 0 && !media[0].video;
            const stacked = stack && media.every(asset => !asset.video);
            const split = copy.length > 0 && (stacked || (media.length === 1 && !media[0].video));
            return (
              <div className={gallery ? 'story-row with-gallery' : split ? 'story-row paired' : 'story-row'} key={j}>
                {gallery && (
                  <Gallery report slides={media} label={heading || section.title}
                    photo={photo} clearSelection={() => select(undefined)} />
                )}
                {(heading || copy.length > 0) && (
                  <div className="story-copy">
                    {heading && <Heading>{renderInline(heading)}</Heading>}
                    {copy.map((block, k) => Array.isArray(block)
                      ? <ul key={k}>{block.map((item, n) => <li key={n}>{renderInline(item)}</li>)}</ul>
                      : <p key={k}>{renderInline(block)}</p>)}
                  </div>
                )}
                {!gallery && media.length > 0 && (
                  <div className={stacked ? 'story-media stacked' : 'story-media'}>
                    {media.map(asset => asset.video
                      ? <LoopVideo key={asset.src} clip={asset} />
                      : photo(asset, false, media))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );

  return (
    <article className={project.brief ? 'container page-content story' : 'container page-content story report'}>
      <nav className="story-links" aria-label="Projects">
        <a href={projectUrl(previous) + previewQuery} title={previous.title}>← Previous project</a>
        <a href={projectUrl(next) + previewQuery} title={next.title}>Next project →</a>
      </nav>
      {preview && <div className="preview-intro">
        <strong>Photo preview</strong> Select a photo to resize it. A fixed height crops the frame.
        <a href={projectUrl(project)}>Exit preview</a>
      </div>}
      <ProjectOverview project={project} photo={photo} clearSelection={() => select(undefined)} />
      {project.sections.length > 0 && (project.brief ? (
        <details ref={notes} className="project-notes" open={preview || undefined}>
          <summary>Design notes</summary>
          {report}
        </details>
      ) : report)}
      {selected && current && (
        <aside className="photo-editor" aria-label="Photo size">
          <div className="preview-actions">
            <strong>{current}</strong>
            <button type="button" onClick={() => select(undefined)}>Done</button>
          </div>
          <SizeControls target={selected.button} size={sizes[current]} change={size => update(current, size)} />
          <div className="preview-actions">
            {selected.group.filter(item => !item.video).length > 1 &&
              <button type="button" onClick={matchWidths}>Match widths</button>}
            <button type="button" onClick={() => update(current, project.sizes[current])}>Reset photo</button>
            {lines && <Settings folder={project.folder} lines={lines} />}
          </div>
        </aside>
      )}
      <dialog ref={viewer} className="story-viewer" aria-label="Enlarged project image"
        onClose={() => setZoom(undefined)} onClick={() => viewer.current?.close()}>
        <button aria-label="Close image" type="button">×</button>
        {zoom && <img src={assetUrl(zoom.src)} alt={zoom.alt} />}
      </dialog>
      {!project.brief && <a className="story-next" href={projectUrl(next) + previewQuery}>
        <span>Next project</span>
        <strong>{next.title} <span aria-hidden="true">↗</span></strong>
      </a>}
    </article>
  );
}
