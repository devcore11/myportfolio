import { Github, Linkedin, Mail, Facebook } from 'lucide-react';

export const projects = {
  css: [
    {
      id: 'css1',
      title: 'Glass Portfolio',
      description:
        'A frosted glass effect personal portfolio layout built with pure CSS and animations.',
      tech: ['HTML', 'CSS', 'Animations'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    },
    {
      id: 'css2',
      title: 'Restaurant Landing Page',
      description:
        'Responsive restaurant website built with Flexbox, Grid, and subtle hover animations.',
      tech: ['HTML', 'CSS', 'Flexbox', 'Grid'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1604147706283-d8b83436fa59',
    },
    {
      id: 'css3',
      title: 'Neon Login Form',
      description:
        'Glowing neon login screen using CSS shadows and transitions.',
      tech: ['HTML', 'CSS'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1553484771-371a605b060b',
    },
    {
      id: 'css4',
      title: 'Animated Loader Pack',
      description:
        'Collection of pure CSS spinners and loaders with colorful transitions.',
      tech: ['CSS', 'Animations', 'Keyframes'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1506765515384-028b60a970df',
    },
  ],

  javascript: [
    {
      id: 'js1',
      title: 'Weather App',
      description:
        'Minimal weather app that fetches live data from an API using vanilla JavaScript.',
      tech: ['HTML', 'CSS', 'JavaScript', 'API'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
    },
    {
      id: 'js2',
      title: 'Expense Tracker',
      description:
        'Track daily expenses with local storage and dynamic chart rendering.',
      tech: ['JavaScript', 'LocalStorage', 'Chart.js'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1581091215367-59ab6c88c9a3',
    },
    {
      id: 'js3',
      title: 'Quiz Game',
      description:
        'Interactive quiz app with scoring and animations using DOM manipulation.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1605902711622-cfb43c44367f',
    },
    {
      id: 'js4',
      title: 'Typing Speed Test',
      description:
        'Real-time typing test app measuring speed and accuracy with JS timers.',
      tech: ['JavaScript', 'Timers', 'Events'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
    },
  ],

  react: [
    {
      id: 'r1',
      title: 'Neon Shop — E-commerce UI',
      description:
        'A playful storefront built with React, Tailwind and optimistic microinteractions.',
      tech: ['React', 'Tailwind', 'Vite', 'Framer Motion'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1616627455536-7e5b8e1d70dc',
    },
    {
      id: 'r2',
      title: 'Studio Portfolio — Photographer Site',
      description:
        'Minimal gallery with parallax and large imagery.',
      tech: ['React', 'Tailwind'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1503264116251-35a269479413',
    },
    {
      id: 'r3',
      title: 'Todo Manager Pro',
      description:
        'A sleek task management app with animations, filters, and persistent storage.',
      tech: ['React', 'Tailwind', 'LocalStorage'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1629904853893-c2c8981a1c60',
    },
    {
      id: 'r4',
      title: 'Movie Explorer',
      description:
        'Movie search app using TMDB API, custom hooks, and Framer Motion transitions.',
      tech: ['React', 'API', 'Framer Motion'],
      link: '#',
      image: 'https://images.unsplash.com/photo-1603791452906-bb2f1f5f8e0c',
    },
  ],
};

export const skills = [
  'Frontend (React, Vite)',
  'Tailwind CSS & Design Systems',
  'UI/UX Prototyping',
  'Accessibility Best Practices',
];

export const contactMethods = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/yourname', icon: Github },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/yourname', icon: Linkedin },
  { id: 'mail', label: 'Email', href: 'mailto:you@example.com', icon: Mail },
  { id: 'facebook', label: 'facebook', href: 'https://facebook/yourname', icon: Facebook },
];
