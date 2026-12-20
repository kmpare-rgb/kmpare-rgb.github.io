export type Asset = {
  src: string;
  small?: string;
  alt: string;
  width?: number;
  height?: number;
  video?: boolean;
  poster?: string;
};

export type StoryRow = {
  heading: string;
  copy: (string | string[])[];
  media: Asset[];
  stack?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tools: string[];
  hero: Asset;
  folder: string;
  cardPosition: [number, number];
  sections: { title: string; rows: StoryRow[] }[];
};

declare const __PROJECTS__: Project[];
export const projects = __PROJECTS__;
export const assetUrl = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
export const projectUrl = (p: Project) => assetUrl('projects/' + p.slug + '/');
