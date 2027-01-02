import fs from 'node:fs';
import path from 'node:path';

const root = 'public/work';

// The same content feeds Vite, the project cards, and the static page metadata.
// Support just the Markdown used in the project READMEs. Never inject raw HTML.
export function readProjects() {
  const folders = fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && /^\d+-/.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => parseInt(a) - parseInt(b));
  const projects = folders.map(readProject);
  if (!projects.length || new Set(projects.map(p => p.slug)).size !== projects.length)
    throw new Error('Expected project folders with unique URL slugs in ' + root);
  return projects;
}

function readProject(folder) {
  const slug = folder.replace(/^\d+-/, '');
  const file = path.join(root, folder, 'README.md');
  const fail = message => { throw new Error(file + ' — ' + message); };
  if (!/^[a-z0-9-]+$/.test(slug)) fail('Use a lowercase, hyphenated folder name.');
  const source = fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n').trim();
  const header = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!header) fail('Missing category and tools header.');
  const field = key => header[1].split('\n').find(line => line.startsWith(key + ':'))
    ?.slice(key.length + 1).trim() || '';
  const category = field('category');
  const crop = field('crop').toLowerCase() || 'center';
  const positions = new Map([
    ['left', [0, 50]], ['right', [100, 50]], ['center', [50, 50]],
    ['top', [50, 0]], ['bottom', [50, 100]],
  ]);
  const percentages = crop.match(/^(100|\d{1,2})%\s+(100|\d{1,2})%$/);
  const cardPosition = percentages ? percentages.slice(1).map(Number) : positions.get(crop);
  if (!cardPosition) fail('Use top, bottom, left, right, center or two percentages such as 50% 80% for crop.');
  const sizes = {};
  for (const line of header[1].split('\n')) {
    if (!line.startsWith('size.')) continue;
    const match = line.match(/^size\.(.+?):\s*(\d{1,3})%\s+(auto|\d{1,4}px)\s*$/);
    if (!match) fail('Expected a photo size such as size.example.webp: 90% auto or 90% 320px.');
    const [, name, percent, height] = match;
    const width = Number(percent);
    const pixels = height === 'auto' ? undefined : parseInt(height, 10);
    if (width < 10 || width > 100 || (pixels !== undefined && (pixels < 80 || pixels > 1200)))
      fail('Use a width of 10–100% and a height of auto or 80–1200px.');
    sizes[name] = { width, height: pixels };
  }
  const tools = field('tools').split(',').map(s => s.trim()).filter(Boolean);
  const lines = source.slice(header[0].length).split('\n').map(s => s.trim());
  const first = lines.findIndex(Boolean);
  if (!lines[first]?.startsWith('# ')) fail('Start with # Project title.');
  const title = lines[first].slice(2);
  let summary = '', hero, section, row;
  const sections = [];
  const noteMedia = [];
  const brief = field('layout') === 'brief';
  const highlights = { intro: '', items: [], media: [] };
  let inHighlights = false;

  function media(line) {
    const match = line.match(/^(!?)\[(.+?)\]\((.+?)\)$/);
    if (!match) return;
    const [, image, alt, name] = match;
    const video = /\.(mp4|webm)$/i.test(name);
    if (!image && !video) return; // Ordinary hyperlinks are inline text, not media.
    if (!video && !/\.(webp|jpe?g|png|avif|gif)$/i.test(name))
      fail('Expected an image or video in ' + line);
    const src = path.posix.join('work', folder, name);
    if (!src.startsWith('work/') || !fs.existsSync('public/' + src))
      fail('Cannot find ' + name);
    const preview = src.replace(/(\.\w+)$/, '-small$1');
    const small = !video && fs.existsSync('public/' + preview) ? preview : undefined;
    const still = src.replace(/\.\w+$/, '-poster.webp');
    const poster = video && fs.existsSync('public/' + still) ? still : undefined;
    return { src, name, small, alt, video, poster };
  }

  function startRow(heading = '', headingLevel = 3) {
    row = { heading, headingLevel, copy: [], media: [] };
    section.rows.push(row);
  }

  for (let i = first + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    if (line.startsWith('## ')) {
      inHighlights = line === '## Highlights';
      if (inHighlights) continue;
      section = { title: line.slice(3), rows: [] };
      sections.push(section);
      row = undefined;
      continue;
    }
    const asset = media(line);
    if (inHighlights) {
      if (asset) highlights.media.push(asset);
      else if (line.startsWith('- ')) {
        const item = line.match(/^- \*\*(.+?)\*\*\s+(.+)$/);
        if (!item) fail('Use - **Label** Short description under ## Highlights.');
        highlights.items.push({ label: item[1], text: item[2] });
      } else highlights.intro = (highlights.intro + ' ' + line).trim();
      continue;
    }
    // Standalone editorial prompts stay in the Markdown, never in the published report.
    if (/^(?:- )?\[[^\]]+\]$/.test(line)) continue;
    if (!section) {
      if (!asset) summary = (summary + ' ' + line).trim();
      else if (!hero && !asset.video) hero = asset;
      else fail('Place one cover image before the first ## heading.');
    } else if (brief) {
      // Keep gallery assets from saved notes without shipping their text.
      if (asset) noteMedia.push(asset);
    } else if (line.startsWith('#### ')) {
      startRow(line.slice(5).trim(), 4);
    } else if (line.startsWith('### ')) {
      startRow(line.slice(4));
    } else if (asset) {
      // In reports, collect a subsection's photos even when paragraphs separate
      // them. A video stays in the reading order and starts a fresh block.
      if (!row || (asset.video && (row.copy.length || row.media.length))) startRow();
      row.media.push(asset);
      if (asset.video) row = undefined;
    } else {
      if (line.startsWith('![')) fail('Check image syntax on ' + line);
      if (!row) startRow();
      if (line.startsWith('- ')) {
        const last = row.copy.at(-1);
        if (Array.isArray(last)) last.push(line.slice(2));
        else row.copy.push([line.slice(2)]);
      } else row.copy.push(line);
    }
  }
  if (!title || !summary || !hero || !category)
    fail('Provide a title, summary, cover image and category.');
  if (brief && !highlights.items.length) fail('Add highlights for a brief project.');
  highlights.media = [...highlights.media, hero, ...noteMedia]
    .filter((item, i, all) => all.findIndex(a => a.src === item.src) === i);
  for (const s of sections) s.rows = s.rows.filter(row => row.media.length || row.copy.length);
  const populated = sections.filter(s => s.rows.length);
  if (!brief && populated.length < 3) fail('Provide at least three populated ## report sections.');
  return { slug, title, summary, category, tools, hero, cardPosition, folder, sizes,
    brief, highlights, sections: populated };
}
