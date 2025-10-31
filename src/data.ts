export const profile = {
  id: '1',
  name: 'Your Name',
  title: 'Full Stack Developer',
  bio: 'Passionate developer with experience in web development.',
  email: 'your.email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  updated_at: new Date().toISOString()
};

export const projects = [
  {
    id: '1',
    title: 'Portfolio Website',
    description: 'A modern portfolio website built with React and TypeScript',
    image_url: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    github_url: 'https://github.com/yourusername/portfolio',
    live_url: 'https://your-portfolio.com',
    display_order: 1,
    created_at: new Date().toISOString()
  }
];

export const skills = [
  {
    id: '1',
    name: 'React',
    category: 'Frontend',
    proficiency: 90,
    display_order: 1,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'TypeScript',
    category: 'Frontend',
    proficiency: 85,
    display_order: 2,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Node.js',
    category: 'Backend',
    proficiency: 80,
    display_order: 3,
    created_at: new Date().toISOString()
  }
];

export const experiences = [
  {
    id: '1',
    company: 'Company Name',
    position: 'Software Developer',
    description: 'Worked on various web development projects using modern technologies.',
    start_date: '2023-01-01',
    end_date: undefined,
    display_order: 1,
    created_at: new Date().toISOString()
  }
];