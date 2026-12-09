export interface Project {
  slug: string;
  title: string;
  summary: string;
  published: boolean;
  image: string;
  alt: string;
  industry: string;
  situation: string;
  scope: readonly string[];
  results: readonly string[];
  services: readonly string[];
}

export const projects: readonly Project[] = [];

export const publishedProjects = projects.filter((project) => project.published);
