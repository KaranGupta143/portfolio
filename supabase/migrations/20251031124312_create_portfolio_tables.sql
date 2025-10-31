/*
  # Portfolio Database Schema

  ## Overview
  Creates the database structure for a professional portfolio website with tables for projects, skills, experience, and contact messages.

  ## New Tables
  
  ### `projects`
  - `id` (uuid, primary key) - Unique identifier
  - `title` (text) - Project name
  - `description` (text) - Project description
  - `image_url` (text) - Project image URL
  - `technologies` (text[]) - Array of technologies used
  - `github_url` (text, nullable) - GitHub repository link
  - `live_url` (text, nullable) - Live project link
  - `display_order` (integer) - Order for displaying projects
  - `created_at` (timestamptz) - Creation timestamp
  
  ### `skills`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Skill name
  - `category` (text) - Skill category (frontend, backend, tools, etc.)
  - `proficiency` (integer) - Proficiency level (1-100)
  - `icon` (text, nullable) - Icon identifier
  - `display_order` (integer) - Order for displaying skills
  - `created_at` (timestamptz) - Creation timestamp
  
  ### `experience`
  - `id` (uuid, primary key) - Unique identifier
  - `company` (text) - Company name
  - `position` (text) - Job position
  - `description` (text) - Job description
  - `start_date` (date) - Start date
  - `end_date` (date, nullable) - End date (null for current position)
  - `display_order` (integer) - Order for displaying experience
  - `created_at` (timestamptz) - Creation timestamp
  
  ### `contact_messages`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Sender name
  - `email` (text) - Sender email
  - `message` (text) - Message content
  - `read` (boolean) - Read status
  - `created_at` (timestamptz) - Creation timestamp

  ### `profile`
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Full name
  - `title` (text) - Professional title
  - `bio` (text) - About me text
  - `email` (text) - Contact email
  - `github` (text, nullable) - GitHub profile URL
  - `linkedin` (text, nullable) - LinkedIn profile URL
  - `twitter` (text, nullable) - Twitter profile URL
  - `avatar_url` (text, nullable) - Profile image URL
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for portfolio content (projects, skills, experience, profile)
  - No authentication required for contact message submission
  - Contact messages are write-only for public users
*/

CREATE TABLE IF NOT EXISTS profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  bio text NOT NULL,
  email text NOT NULL,
  github text,
  linkedin text,
  twitter text,
  avatar_url text,
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  technologies text[] DEFAULT '{}',
  github_url text,
  live_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  proficiency integer NOT NULL CHECK (proficiency >= 0 AND proficiency <= 100),
  icon text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experience (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company text NOT NULL,
  position text NOT NULL,
  description text NOT NULL,
  start_date date NOT NULL,
  end_date date,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view profile"
  ON profile FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can view projects"
  ON projects FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can view skills"
  ON skills FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can view experience"
  ON experience FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public can submit contact messages"
  ON contact_messages FOR INSERT
  TO public
  WITH CHECK (true);

INSERT INTO profile (name, title, bio, email, github, linkedin) VALUES
(
  'Alex Morgan',
  'Full Stack Developer',
  'Passionate full-stack developer with 5+ years of experience building modern web applications. I specialize in React, TypeScript, Node.js, and cloud technologies. I love creating intuitive user experiences and scalable backend systems.',
  'alex.morgan@example.com',
  'https://github.com/alexmorgan',
  'https://linkedin.com/in/alexmorgan'
);

INSERT INTO projects (title, description, image_url, technologies, github_url, live_url, display_order) VALUES
(
  'E-Commerce Platform',
  'A full-featured e-commerce platform with real-time inventory management, payment processing, and order tracking. Built with React, Node.js, and PostgreSQL.',
  'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe'],
  'https://github.com/example/ecommerce',
  'https://demo-ecommerce.example.com',
  1
),
(
  'Task Management App',
  'Collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.',
  'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
  'https://github.com/example/taskapp',
  'https://taskapp.example.com',
  2
),
(
  'Analytics Dashboard',
  'Real-time analytics dashboard with interactive charts, data visualization, and comprehensive reporting capabilities.',
  'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
  ARRAY['React', 'D3.js', 'Python', 'FastAPI', 'MongoDB'],
  'https://github.com/example/analytics',
  'https://analytics.example.com',
  3
);

INSERT INTO skills (name, category, proficiency, display_order) VALUES
('React', 'Frontend', 95, 1),
('TypeScript', 'Frontend', 90, 2),
('JavaScript', 'Frontend', 95, 3),
('Tailwind CSS', 'Frontend', 85, 4),
('Node.js', 'Backend', 90, 5),
('PostgreSQL', 'Backend', 85, 6),
('Supabase', 'Backend', 80, 7),
('MongoDB', 'Backend', 75, 8),
('Git', 'Tools', 90, 9),
('Docker', 'Tools', 75, 10),
('AWS', 'Tools', 70, 11),
('Figma', 'Design', 80, 12);

INSERT INTO experience (company, position, description, start_date, end_date, display_order) VALUES
(
  'TechCorp Solutions',
  'Senior Full Stack Developer',
  'Led development of microservices architecture serving 100K+ users. Mentored junior developers and established coding standards. Reduced page load times by 40% through optimization.',
  '2021-06-01',
  NULL,
  1
),
(
  'StartupXYZ',
  'Full Stack Developer',
  'Built core features for SaaS platform from scratch. Implemented CI/CD pipeline and automated testing. Collaborated with design team to create responsive user interfaces.',
  '2019-03-01',
  '2021-05-31',
  2
),
(
  'Digital Agency Inc',
  'Junior Web Developer',
  'Developed client websites and web applications. Worked with React, WordPress, and various CMS platforms. Gained experience in agile development and client communication.',
  '2018-01-01',
  '2019-02-28',
  3
);