export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  repoUrl: string;
  liveUrl?: string;
  tags: string[];
}
