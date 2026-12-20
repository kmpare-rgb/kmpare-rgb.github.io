import { useEffect, useState } from 'react';
import type { PhotoSize } from '../content';

export function measuredWidth(target: HTMLElement) {
  const column = target.parentElement!.getBoundingClientRect().width;
  return Math.max(10, Math.min(100, Math.round(100 * target.getBoundingClientRect().width / (column || 1))));
}

export function sizeStyle(size?: PhotoSize) {
  if (!size) return;
  return {
    width: size.width + '%',
    height: size.height ? 'min(' + size.height + 'px, 130vw)' : undefined,
  };
}

export function sizeLine(name: string, size: PhotoSize) {
  return 'size.' + name + ': ' + size.width + '% ' + (size.height ? size.height + 'px' : 'auto');
}

export function SizeControls({ target, size, change }: {
  target: HTMLElement | null;
  size?: PhotoSize;
  change: (size: PhotoSize) => void;
}) {
  const [box, setBox] = useState({ width: 100, height: 400 });
  useEffect(() => {
    if (!target) return;
    const frame = target.parentElement!;
    const measure = () => setBox({
      width: measuredWidth(target),
      height: target.offsetHeight,
    });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(target);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [target]);

  const width = size?.width ?? box.width;
  return (
    <div className="size-controls">
      <label>Width
        <input type="range" min="10" max="100" value={width} aria-label="Image width"
          onChange={e => change({ width: e.currentTarget.valueAsNumber, height: size?.height })} />
        <output>{width}%</output>
      </label>
      <label>Height
        <input type="range" min="80" max="1200" value={size?.height ?? box.height} aria-label="Image height"
          onChange={e => change({ width, height: e.currentTarget.valueAsNumber })} />
        <output>{size?.height ? size.height + 'px' : 'Auto'}</output>
      </label>
      <button type="button" disabled={!size?.height} onClick={() => change({ width })}>Auto height</button>
    </div>
  );
}

export function Settings({ folder, lines }: { folder: string; lines: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  useEffect(() => setStatus('idle'), [lines]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(lines);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }
  return (
    <div className="photo-settings">
      <button type="button" onClick={copy}>{status === 'copied' ? 'Copied' : 'Copy settings'}</button>
      <a href={'https://github.com/kmpare-rgb/kmpare-rgb.github.io/edit/main/public/work/' + folder + '/README.md'}
        target="_blank" rel="noopener noreferrer">Edit README ↗</a>
      <details open={status === 'manual'}>
        <summary>How to save</summary>
        {status === 'manual' && <p>Select the settings below to copy manually.</p>}
        <pre>{lines}</pre>
        <p>Under <b>tools</b>, add or replace the matching lines and commit on GitHub. Preview changes disappear on reload.</p>
      </details>
    </div>
  );
}
