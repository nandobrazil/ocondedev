import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type ProjectStatus = Project['data']['status'];
export type ProjectCategory = Project['data']['category'];

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'No ar',
  preview: 'Prévia',
  frozen: 'Congelado',
  archived: 'Arquivado',
  private: 'Privado',
};

export const categoryLabel: Record<ProjectCategory, string> = {
  product: 'Produtos',
  lab: 'Laboratório',
  infra: 'Infra e ferramentas',
  library: 'Bibliotecas',
  personal: 'Pessoal',
};

export const categoryOrder: ProjectCategory[] = ['product', 'lab', 'infra', 'library', 'personal'];

type ProjectLinkKey = keyof Project['data']['links'];

const linkLabel: Record<Exclude<ProjectLinkKey, 'site'>, string> = {
  docs: 'Documentação',
  status: 'Página de status',
  repo: 'Código no GitHub',
  package: 'Pacote no npm',
  store: 'App Store',
};

export const projectLinks = (project: Project) =>
  (Object.entries(project.data.links) as [ProjectLinkKey, string | undefined][]).flatMap(([key, url]) =>
    url ? [{ url, label: key === 'site' ? new URL(url).host : linkLabel[key] }] : [],
  );

export const sortProjects = (projects: Project[]) => [...projects].sort((a, b) => a.data.order - b.data.order);

export const featuredProjects = (projects: Project[]) =>
  projects
    .filter((project) => project.data.featured !== undefined)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0))
    .slice(0, 7);

export const relatedProjects = (projects: Project[], current: Project, count = 3) => {
  const others = sortProjects(projects).filter((project) => project.id !== current.id);
  const sameCategory = others.filter((project) => project.data.category === current.data.category);
  const rest = others.filter((project) => project.data.category !== current.data.category);
  return [...sameCategory, ...rest].slice(0, count);
};
