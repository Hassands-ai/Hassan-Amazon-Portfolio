// ================================
// Navigation
// ================================

export interface NavItem {
  title: string;
  href: string;
}

// ================================
// Services
// ================================

export interface Service {
  title: string;
  description: string;
  icon: string;
}

// ================================
// Skills
// ================================

export interface Skill {
  title: string;
  percentage: number;
}

// ================================
// Experience
// ================================

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
}

// ================================
// Portfolio Projects
// ================================

export interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

// ================================
// Testimonials
// ================================

export interface Testimonial {
  name: string;
  designation: string;
  company: string;
  feedback: string;
  image: string;
}