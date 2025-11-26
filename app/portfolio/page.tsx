'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Header } from '@/components/header'

interface PortfolioProject {
  id: string
  title: string
  category: string
  description: string
  image: string
  tags: string[]
}

const projects: PortfolioProject[] = [
  {
    id: '1',
    title: 'Advanced Biotech Research Platform',
    category: 'Biotechnology',
    description: 'Developed a comprehensive research platform for biotech analysis and data management.',
    image: '/biotech-research-platform.jpg',
    tags: ['Research', 'Biotech']
  },
  {
    id: '2',
    title: 'Smart Agricultural Monitoring System',
    category: 'Agriculture',
    description: 'IoT-based system for real-time crop monitoring and yield optimization.',
    image: '/smart-agriculture-monitoring.jpg',
    tags: ['IoT', 'Agriculture']
  },
  {
    id: '3',
    title: 'Renewable Energy Analytics Dashboard',
    category: 'Energy',
    description: 'Comprehensive analytics platform for renewable energy management and optimization.',
    image: '/renewable-energy-dashboard.png',
    tags: ['Energy', 'Analytics']
  },
  {
    id: '4',
    title: 'Climate Data Analysis System',
    category: 'Environmental',
    description: 'Advanced system for analyzing and visualizing climate data patterns.',
    image: '/climate-data-analysis.png',
    tags: ['Climate', 'Data']
  },
  {
    id: '5',
    title: 'Medical Imaging AI Solution',
    category: 'Healthcare',
    description: 'AI-powered medical image analysis for improved diagnostics.',
    image: '/medical-imaging-ai.png',
    tags: ['AI', 'Healthcare']
  },
  {
    id: '6',
    title: 'Sustainable Materials Lab',
    category: 'Materials Science',
    description: 'Research and development platform for sustainable material innovations.',
    image: '/sustainable-materials-science.jpg',
    tags: ['Materials', 'Sustainable']
  },
  {
    id: '7',
    title: 'Quantum Computing Framework',
    category: 'Technology',
    description: 'Framework for quantum algorithm development and simulation.',
    image: '/quantum-computing-framework.jpg',
    tags: ['Quantum', 'Computing']
  },
  {
    id: '8',
    title: 'Environmental Monitoring Network',
    category: 'Environmental',
    description: 'Global network for real-time environmental data collection and analysis.',
    image: '/environmental-monitoring-network.jpg',
    tags: ['Environment', 'IoT']
  },
  {
    id: '9',
    title: 'Genomic Research Database',
    category: 'Biotechnology',
    description: 'Scalable database system for genomic data storage and analysis.',
    image: '/genomic-research-database.jpg',
    tags: ['Genomics', 'Database']
  },
  {
    id: '10',
    title: 'Smart City Infrastructure',
    category: 'Urban Tech',
    description: 'Integrated IoT solution for smart city management and optimization.',
    image: '/smart-city-infrastructure.jpg',
    tags: ['Smart City', 'IoT']
  },
  {
    id: '11',
    title: 'Precision Agriculture Analytics',
    category: 'Agriculture',
    description: 'Data-driven platform for optimizing agricultural yields and resources.',
    image: '/precision-agriculture-analytics.jpg',
    tags: ['Agriculture', 'Analytics']
  },
  {
    id: '12',
    title: 'Neural Network Optimization',
    category: 'AI',
    description: 'Advanced algorithms for neural network training and optimization.',
    image: '/neural-network-optimization.jpg',
    tags: ['AI', 'ML']
  }
]

export default function PortfolioPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = useMemo(() => {
    return projects.filter(project =>
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  }, [searchQuery])

  const categories = Array.from(new Set(projects.map(p => p.category)))

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">Portfolio</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our innovative projects and research initiatives across various fields.
            </p>
          </div>

          {/* Search Section */}
          <div className="mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Type to search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category Filter Info */}
          <div className="mb-8 flex flex-wrap gap-2">
            <span className="text-sm text-muted-foreground">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-sm text-primary hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-lg overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground mb-4">No projects found matching your search.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-primary hover:underline font-medium"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
