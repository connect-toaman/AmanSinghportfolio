import type { ProjectItem } from '@/types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    slug: 'pradeshik-news-bihar',
    indexLabel: '01',
    title: 'Pradeshik News Bihar',
    subtitle: 'Digital News Platform',
    category: 'Personal',
    stack: ['React.js', 'Node.js', 'Firebase'],
    summary:
      'A regional news-sharing platform with user authentication, news publishing, district-based filtering, and admin-managed content approval.',
    objective:
      'Provide a structured regional news-sharing workflow where contributors can submit stories by district and administrators can review and approve content before publication.',
    description:
      'Built as an end-to-end regional news-sharing platform combining a React.js frontend with Node.js and Firebase services to support authenticated publishing, district-level filtering, and editorial moderation.',
    features: [
      'User authentication for contributors and administrators',
      'News publishing submission workflow',
      'District-based news filtering',
      'Admin-managed content approval queue',
    ],
    implementationDetails: [
      'Frontend built with React.js for browsing, filtering, and submission views',
      'Node.js and Firebase integration for authentication, data storage, and approval workflows',
    ],
    imageUrl: undefined,
    liveUrl: undefined,
    repoUrl: undefined,
    assetsPending: true,
  },
  {
    slug: 'ai-powered-task-manager',
    indexLabel: '02',
    title: 'AI-Powered Task Manager',
    subtitle: 'Intelligent Productivity Workspace',
    category: 'Personal',
    stack: ['React.js', 'Node.js', 'Firebase', 'AI API'],
    summary:
      'A task-management application with authentication, real-time synchronization, task management, and AI-powered functionality.',
    objective:
      'Combine reliable real-time task synchronization across authenticated sessions with AI-assisted task functionality.',
    description:
      'An end-to-end task-management application built with React.js, Node.js, Firebase, and an AI API to support authenticated workspaces, real-time updates, and AI-powered features.',
    features: [
      'User authentication',
      'Real-time task synchronization',
      'Core task creation, organization, and management',
      'AI-powered functionality integrated via API',
    ],
    implementationDetails: [
      'React.js client paired with Node.js and Firebase for real-time state synchronization',
      'External AI API integration for intelligent task assistance',
    ],
    imageUrl: undefined,
    liveUrl: undefined,
    repoUrl: undefined,
    assetsPending: true,
  },
  {
    slug: 'youtube-music-inspired-streaming-app',
    indexLabel: '03',
    title: 'YouTube Music-Inspired Streaming App',
    subtitle: 'Responsive Audio Interface',
    category: 'Personal',
    stack: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    summary:
      'A responsive music-streaming interface with interactive navigation and playback functionality.',
    objective:
      'Create a responsive, media-focused web interface supporting smooth interactive navigation and audio playback across screen sizes.',
    description:
      'An end-to-end responsive music-streaming web application built with React.js, JavaScript, HTML, and CSS, featuring interactive navigation and playback controls.',
    features: [
      'Responsive layout adapting across desktop and mobile viewports',
      'Interactive navigation between views',
      'Audio playback functionality',
    ],
    implementationDetails: [
      'Component-based UI built with React.js and JavaScript',
      'Responsive styling crafted with HTML and CSS using AI-assisted development workflows',
    ],
    imageUrl: undefined,
    liveUrl: undefined,
    repoUrl: undefined,
    assetsPending: true,
  },
  {
    slug: 'ai-powered-environmental-change-detection',
    indexLabel: '04',
    title: 'AI-Powered Environmental Change Detection',
    subtitle: 'Satellite Imagery Analysis',
    category: 'Academic',
    stack: ['Python', 'OpenCV', 'Machine Learning'],
    summary:
      'A satellite-imagery analysis project designed to identify environmental changes such as deforestation and waterbody changes.',
    objective:
      'Analyze satellite imagery to detect and highlight environmental shifts, specifically deforestation and waterbody changes.',
    description:
      'An academic computer-vision and machine-learning project built in Python using OpenCV to process satellite imagery and identify environmental changes over time.',
    features: [
      'Satellite imagery processing and comparison',
      'Deforestation change identification',
      'Waterbody change detection',
    ],
    implementationDetails: [
      'Image preprocessing and computer-vision operations implemented with Python and OpenCV',
      'Machine Learning pipeline applied to detect land-cover and waterbody changes',
    ],
    imageUrl: undefined,
    liveUrl: undefined,
    repoUrl: undefined,
    assetsPending: true,
  },
];
