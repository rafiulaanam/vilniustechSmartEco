// src/data/projects.ts

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export const projects: PortfolioProject[] = [
  {
    id: '1',
    title: 'Advanced Biotech Research Platform',
    category: 'Biotechnology',
    description: 'Developed a comprehensive research platform for biotech analysis and data management.',
    image: '/biotech-research-platform.jpg',
    tags: ['Research', 'Biotech'],
  },
  {
    id: '2',
    title: 'Smart Agricultural Monitoring System',
    category: 'Agriculture',
    description: 'IoT-based system for real-time crop monitoring and yield optimization.',
    image: '/smart-agriculture-monitoring.jpg',
    tags: ['IoT', 'Agriculture'],
  },
  {
    id: '3',
    title: 'Renewable Energy Analytics Dashboard',
    category: 'Energy',
    description: 'Comprehensive analytics platform for renewable energy management and optimization.',
    image: '/renewable-energy-dashboard.png',
    tags: ['Energy', 'Analytics'],
  },
  {
    id: '4',
    title: 'Climate Data Analysis System',
    category: 'Environmental',
    description: 'Advanced system for analyzing and visualizing climate data patterns.',
    image: '/climate-data-analysis.png',
    tags: ['Climate', 'Data'],
  },
  {
    id: '5',
    title: 'Medical Imaging AI Solution',
    category: 'Healthcare',
    description: 'AI-powered medical image analysis for improved diagnostics.',
    image: '/medical-imaging-ai.png',
    tags: ['AI', 'Healthcare'],
  },
  {
    id: '6',
    title: 'Sustainable Materials Lab',
    category: 'Materials Science',
    description: 'Research and development platform for sustainable material innovations.',
    image: '/sustainable-materials-science.jpg',
    tags: ['Materials', 'Sustainable'],
  },
  {
    id: '7',
    title: 'Quantum Computing Framework',
    category: 'Technology',
    description: 'Framework for quantum algorithm development and simulation.',
    image: '/quantum-computing-framework.jpg',
    tags: ['Quantum', 'Computing'],
  },
  {
    id: '8',
    title: 'Environmental Monitoring Network',
    category: 'Environmental',
    description: 'Global network for real-time environmental data collection and analysis.',
    image: '/environmental-monitoring-network.jpg',
    tags: ['Environment', 'IoT'],
  },
  {
    id: '9',
    title: 'Genomic Research Database',
    category: 'Biotechnology',
    description: 'Scalable database system for genomic data storage and analysis.',
    image: '/genomic-research-database.jpg',
    tags: ['Genomics', 'Database'],
  },
  {
    id: '10',
    title: 'Smart City Infrastructure',
    category: 'Urban Tech',
    description: 'Integrated IoT solution for smart city management and optimization.',
    image: '/smart-city-infrastructure.jpg',
    tags: ['Smart City', 'IoT'],
  },
  {
    id: '11',
    title: 'Precision Agriculture Analytics',
    category: 'Agriculture',
    description: 'Data-driven platform for optimizing agricultural yields and resources.',
    image: '/precision-agriculture-analytics.jpg',
    tags: ['Agriculture', 'Analytics'],
  },
  {
    id: '12',
    title: 'Neural Network Optimization',
    category: 'AI',
    description: 'Advanced algorithms for neural network training and optimization.',
    image: '/neural-network-optimization.jpg',
    tags: ['AI', 'ML'],
  },
]
