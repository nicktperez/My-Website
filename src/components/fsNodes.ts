export type FsNodeId = 'root' | 'experience' | 'story' | 'skills' | 'projects' | 'contact';

export type FsFileBlock = {
  name: string;
  ox: number;
  oz: number;
  w: number;
  d: number;
  h: number;
  tone: 'cobalt' | 'cyan' | 'amber' | 'slate';
};

export type FsDirectoryNode = {
  id: FsNodeId;
  path: string;
  label: string;
  href: string;
  x: number;
  z: number;
  w: number;
  d: number;
  parent?: FsNodeId;
  accent: 'cobalt' | 'cyan' | 'amber' | 'slate';
  files: FsFileBlock[];
};

export const FS_NODES: FsDirectoryNode[] = [
  {
    id: 'root',
    path: '/',
    label: 'root',
    href: '#experience',
    x: 5.5,
    z: 13.5,
    w: 5.0,
    d: 3.4,
    accent: 'cobalt',
    files: [
      { name: 'nick.sys', ox: -1.4, oz: -0.3, w: 1.0, d: 1.0, h: 1.8, tone: 'cobalt' },
      { name: 'init.d', ox: 0.1, oz: 0.2, w: 1.1, d: 1.0, h: 2.3, tone: 'cyan' },
      { name: 'resume.pdf', ox: 1.5, oz: -0.3, w: 0.9, d: 0.9, h: 1.5, tone: 'slate' },
    ],
  },
  {
    id: 'experience',
    path: '/experience',
    label: 'experience',
    href: '#experience',
    x: -2.2,
    z: 23.0,
    w: 6.6,
    d: 4.6,
    parent: 'root',
    accent: 'cobalt',
    files: [
      { name: 'el-dorado-bh', ox: -2.0, oz: -0.7, w: 1.35, d: 1.25, h: 5.8, tone: 'cobalt' },
      { name: 'plug-n-play', ox: -0.1, oz: -0.4, w: 1.35, d: 1.25, h: 4.7, tone: 'cyan' },
      { name: 'county-it', ox: 1.8, oz: -0.8, w: 1.3, d: 1.2, h: 5.3, tone: 'cobalt' },
      { name: 'jamf.sh', ox: -1.0, oz: 1.1, w: 1.1, d: 1.0, h: 3.0, tone: 'slate' },
      { name: 'intune.ps1', ox: 1.0, oz: 1.0, w: 1.05, d: 1.0, h: 2.8, tone: 'slate' },
    ],
  },
  {
    id: 'skills',
    path: '/skills',
    label: 'skills',
    href: '#capabilities',
    x: 8.4,
    z: 21.5,
    w: 5.8,
    d: 4.2,
    parent: 'root',
    accent: 'cyan',
    files: [
      { name: 'endpoints', ox: -1.5, oz: -0.6, w: 1.35, d: 1.25, h: 4.8, tone: 'cyan' },
      { name: 'identity', ox: 0.5, oz: -0.2, w: 1.35, d: 1.25, h: 4.4, tone: 'cobalt' },
      { name: 'automation', ox: 1.9, oz: 0.8, w: 1.0, d: 1.0, h: 3.1, tone: 'slate' },
      { name: 'security', ox: -0.7, oz: 1.0, w: 1.1, d: 0.95, h: 3.6, tone: 'cyan' },
    ],
  },
  {
    id: 'story',
    path: '/story',
    label: 'story',
    href: '#story',
    x: 17.5,
    z: 27.5,
    w: 5.8,
    d: 4.4,
    parent: 'skills',
    accent: 'amber',
    files: [
      { name: 'caldor.log', ox: -1.4, oz: -0.5, w: 1.45, d: 1.35, h: 6.4, tone: 'amber' },
      { name: 'tahoe-link', ox: 0.7, oz: -0.7, w: 1.3, d: 1.2, h: 4.5, tone: 'amber' },
      { name: 'shelters.net', ox: 1.8, oz: 0.9, w: 1.1, d: 1.0, h: 3.1, tone: 'cobalt' },
      { name: 'snap-ops', ox: -0.5, oz: 1.1, w: 1.0, d: 1.0, h: 2.6, tone: 'slate' },
    ],
  },
  {
    id: 'projects',
    path: '/projects',
    label: 'projects',
    href: '#work',
    x: 3.0,
    z: 35.5,
    w: 5.8,
    d: 4.2,
    parent: 'experience',
    accent: 'slate',
    files: [
      { name: 'mactrace', ox: -1.6, oz: -0.6, w: 1.25, d: 1.15, h: 3.9, tone: 'slate' },
      { name: 'orbitlab', ox: 0.2, oz: -0.4, w: 1.25, d: 1.15, h: 4.4, tone: 'cobalt' },
      { name: 'siem-lab', ox: 1.8, oz: -0.6, w: 1.15, d: 1.1, h: 3.2, tone: 'slate' },
    ],
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'contact',
    href: '#contact',
    x: 13.8,
    z: 39.5,
    w: 5.4,
    d: 4.0,
    parent: 'projects',
    accent: 'cyan',
    files: [
      { name: 'resume.pdf', ox: -1.3, oz: -0.4, w: 1.35, d: 1.2, h: 4.6, tone: 'cyan' },
      { name: 'mailto.sh', ox: 0.7, oz: -0.5, w: 1.25, d: 1.15, h: 3.8, tone: 'cobalt' },
      { name: 'github.url', ox: 1.5, oz: 0.9, w: 0.95, d: 0.95, h: 2.3, tone: 'slate' },
    ],
  },
];
