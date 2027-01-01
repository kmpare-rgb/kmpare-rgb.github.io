export type Asset = {
  src: string;
  small?: string;
  alt: string;
  width?: number;
  height?: number;
  video?: boolean;
  poster?: string;
};

export type PhotoSize = { width: number; height?: number };
export type ProjectMedia = Asset & { name: string };

export type StoryRow = {
  heading: string;
  headingLevel: 3 | 4;
  copy: (string | string[])[];
  media: ProjectMedia[];
  stack?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tools: string[];
  hero: ProjectMedia;
  sizes: Record<string, PhotoSize>;
  folder: string;
  cardPosition: [number, number];
  brief: boolean;
  highlights: {
    intro: string;
    items: { label: string; text: string }[];
    media: ProjectMedia[];
  };
  sections: { title: string; rows: StoryRow[] }[];
};

declare const __PROJECTS__: Project[];
export const projects = __PROJECTS__;
export const assetUrl = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
export const preview = new URLSearchParams(location.search).has('crop');
export const previewQuery = preview ? '?crop' : '';
export const projectUrl = (p: Project) => assetUrl('projects/' + p.slug + '/');
