export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  mode: 'hardware' | 'vision' | 'audio';
  metrics: { label: string; value: string }[];
  bullets: string[];
  tags: string[];
}

export interface InternshipItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface SkillGroup {
  category: string;
  accent: 'cyan' | 'indigo' | 'teal' | 'violet';
  items: string[];
}

/**
 * Central resume & link configuration for Vinoth G.
 * Update `linkedinUrl`, `githubUrl`, or replace `public/profile.jpg`
 * with your own photo at any time.
 */
export const PROFILE = {
  name: 'VINOTH G',
  role: 'Artificial Intelligence & Data Science',
  focus: 'Generative AI • LLM • RAG • Deep Learning',
  location: 'Chennai, Tamil Nadu',
  phone: '9791629880',
  phoneHref: 'tel:+919791629880',
  email: 'g.vinoth.off@gmail.com',
  emailHref: 'mailto:g.vinoth.off@gmail.com',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=g.vinoth.off@gmail.com',
  // Replace with your full profile URLs if needed:
  linkedinUrl: 'https://www.linkedin.com',
  githubUrl: 'https://github.com/vinothg06',
  // Place a photo at public/profile.jpg to display it automatically, or use the UI upload button
  profileImage: '/profile.jpg',
  placeholderImage: '/profile-placeholder.svg',
  summary:
    'B.Tech graduate in Artificial Intelligence and Data Science with foundational skills in Python, Machine Learning, and Deep Learning, currently pursuing specialized training in Generative AI. Familiar with LLM, RAG, and prompt engineering. Hands-on experience in developing AI-based projects, with strong problem-solving, analytical thinking, communication, teamwork, and adaptability skills. Eager to apply technical knowledge and contribute to innovative Generative AI solutions in a professional environment.',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    accent: 'cyan',
    items: ['Python'],
  },
  {
    category: 'AI / ML',
    accent: 'indigo',
    items: ['Generative AI', 'Machine Learning', 'LLM'],
  },
  {
    category: 'Technologies',
    accent: 'teal',
    items: ['RAG', 'Git', 'GitHub', 'Front-End Technologies'],
  },
  {
    category: 'Soft Skills',
    accent: 'violet',
    items: ['Communication', 'Critical Thinking'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'laptop-tracker',
    title: 'Stealthy Tamper Resistant Embedded Laptop Tracking System',
    subtitle: 'Embedded IoT • Anti-Theft Hardware & Cloud Telemetry',
    mode: 'hardware',
    metrics: [
      { label: 'GPS Accuracy', value: '±5m' },
      { label: 'Indoor Wi-Fi', value: '20–50m' },
      { label: 'GSM Reliability', value: '98%' },
      { label: 'Battery Life', value: '72+ hrs' },
    ],
    bullets: [
      'Designed an OS-independent anti-theft module using ESP32, GPS, and GSM with a dedicated Li-Po battery.',
      'Achieved ±5m GPS accuracy, 20–50m indoor Wi-Fi positioning, 98% GSM success rate, and 72+ hour battery life.',
      'Integrated Firebase cloud and mobile app for real-time tracking and theft-triggered alerts.',
    ],
    tags: ['ESP32', 'GPS', 'GSM', 'Wi-Fi Positioning', 'Firebase', 'Li-Po'],
  },
  {
    id: 'deepfake-detection',
    title: 'Deepfake Detection',
    subtitle: 'Computer Vision • CNN & Transfer Learning',
    mode: 'vision',
    metrics: [
      { label: 'Detection Accuracy', value: '92%' },
      { label: 'Datasets', value: 'FF++ & DFDC' },
      { label: 'Acceleration', value: 'GPU' },
    ],
    bullets: [
      'Developed a CNN-based deepfake detection model using transfer learning to analyze images.',
      'Processed FaceForensics++ and DFDC datasets using OpenCV and implemented the model using TensorFlow/Keras with GPU acceleration.',
      'Achieved 92% accuracy in detecting fake photos.',
    ],
    tags: ['Python', 'CNN', 'Transfer Learning', 'OpenCV', 'TensorFlow / Keras', 'GPU'],
  },
  {
    id: 'ai-music-gan',
    title: 'AI Music Generator Using GAN',
    subtitle: 'Generative Deep Learning • Latent Space Synthesis',
    mode: 'audio',
    metrics: [
      { label: 'Architecture', value: 'GAN' },
      { label: 'Generator', value: 'Latent Space' },
      { label: 'Discriminator', value: 'Pattern Critic' },
    ],
    bullets: [
      'Developed an AI-based music generator using Generative Adversarial Networks (GANs).',
      'The Generator creates melodies through latent space transformations, while the Discriminator refines them by comparing with real music patterns.',
    ],
    tags: ['Generative AI', 'GANs', 'Deep Learning', 'Latent Space', 'Python'],
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'dvein-innovations',
    role: 'AI/DS Intern',
    company: 'Dvein Innovations',
    period: '2025',
    description: 'Developed a Deepfake Detection project using CNN and transfer learning.',
    tags: ['AI / Data Science', 'CNN', 'Transfer Learning'],
  },
  {
    id: 'arul-technologies',
    role: 'AI/ML Intern',
    company: 'Arul Technologies',
    period: '2024',
    description: 'Developed a Multiple Disease Prediction project using Machine Learning.',
    tags: ['AI / ML', 'Machine Learning', 'Predictive Modeling'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'Anand Institute of Higher Technology, Kazhipattur, OMR, Chennai',
    period: '2022 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.2',
  },
  {
    id: 'hsc',
    degree: 'HSC (Higher Secondary Certificate)',
    institution: 'Buvana Krishnan Matriculation Higher Secondary School, Kelambakkam, OMR, Chengalpattu',
    period: '2021 – 2022',
    scoreLabel: 'Percentage',
    scoreValue: '85%',
  },
  {
    id: 'sslc',
    degree: 'SSLC (Secondary School Leaving Certificate)',
    institution: 'Buvana Krishnan Matriculation Higher Secondary School, Kelambakkam, OMR, Chengalpattu',
    period: '2019 – 2020',
    scoreLabel: 'Percentage',
    scoreValue: '84%',
  },
];

export const WORKSHOPS: { title: string; focus: string }[] = [
  {
    title: 'GENORCASX – AI Workshop',
    focus: 'Artificial Intelligence & Generative AI Concepts',
  },
  {
    title: 'Sutherland – Workshop on Effective Communication',
    focus: 'Professional Communication & Workplace Readiness',
  },
];

export const ADDITIONAL_INFO = {
  languages: ['Tamil', 'English'],
  interests: ['Prompt Engineering', 'NLP', 'AI Application Development'],
};
