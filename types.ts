
export enum Page {
  Home = 'HOME',
  Visualizer = 'VISUALIZER',
  Learn = 'LEARN',
  About = 'ABOUT',
}

export interface Node {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  status: 'idle' | 'active' | 'connecting';
  region: string;
  lastJob: string;
  pingTime?: number;
  pulseTime?: number;
}
