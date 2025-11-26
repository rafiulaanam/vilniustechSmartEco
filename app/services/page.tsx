'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

interface ServiceItem {
  id: number
  title: string
  description: string
  category: string
}

interface ServiceCategory {
  id: string
  name: string
  services: ServiceItem[]
}

export default function ServicesPage() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>('tech')
  const [expandedService, setExpandedService] = useState<number | null>(null)

  const serviceCategories: ServiceCategory[] = [
    {
      id: 'tech',
      name: 'Technologijos mokslai',
      services: [
        {
          id: 1,
          title: 'Pasliaugos pavadinimas',
          description: 'Radono ekshaliacijos, kaip metodo rizikos zonoms Lietuvoje nustatyti, eksperimentiniai tyrimai ir įvertinimas',
          category: 'Technologijos mokslai'
        },
        {
          id: 2,
          title: 'Difuzinių emiklių oro taršos kokybei vertinti tyrimai ir kuriamos',
          description: 'Radono ekshaliacijos, kaip metodo rizikos zonoms Lietuvoje nustatyti, eksperimentiniai tyrimai ir įvertinimas',
          category: 'Technologijos mokslai'
        },
        {
          id: 3,
          title: 'Naujos kartos konstrukcijos katalitinis dujų valymo nuo azoto oksidų jrenginys',
          description: 'Naujos kartos biotechnologijų, skirtu mažų gabaritų bioreaktoriuose išsikirianciųjy biodujų nuo sieros vandenilio ir amoniako valymui, taikomieji mokslal tyrimai',
          category: 'Technologijos mokslai'
        },
        {
          id: 4,
          title: 'Naujos kartos biotechnologijų, skirtu mažų',
          description: 'Naujos kartos biotechnologijų, skirtu mažų gabaritų bioreaktoriuose išsikirianciųjy biodujų nuo sieros vandenilio ir amoniako valymui, taikomieji mokslal tyrimai',
          category: 'Technologijos mokslai'
        },
        {
          id: 5,
          title: 'Triukšmo slpinimo sienelių, su padangu gumos granulėmis',
          description: 'Triukšmo slpinimo sienelių, su padangu gumos granulėmis triukšmul slopinti, tyrimai ir taiky mas',
          category: 'Technologijos mokslai'
        }
      ]
    },
    {
      id: 'physics',
      name: 'Fiziniai mokslai',
      services: [
        {
          id: 6,
          title: 'Biologiškai skaidžiu atliekų eksperimentiniai tyrimai',
          description: 'Biologiskal skaidziy atlieky eksperimentiniai tyrimai',
          category: 'Fiziniai mokslai'
        },
        {
          id: 7,
          title: 'Triukšmo lygiu tyrimai aplinkoje ir pastatuose',
          description: 'Triukšmo lygiu tyrimai aplinkoje ir pastatuose',
          category: 'Fiziniai mokslai'
        }
      ]
    },
    {
      id: 'bio',
      name: 'Biologija',
      services: [
        {
          id: 8,
          title: 'Bioinformatika ir sistemų biologija',
          description: 'Bioinformatikos ir sistemų biologijos tyrimai',
          category: 'Biologija'
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Services</h1>
            <p className="text-lg text-foreground/60">Explore our comprehensive range of scientific and technical services</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Categories */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
                <h2 className="text-lg font-semibold text-foreground mb-6">Mokslo sritis</h2>
                <div className="space-y-2">
                  {serviceCategories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                      className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-left"
                    >
                      <span className={`font-medium ${expandedCategory === category.id ? 'text-primary' : 'text-foreground/70'}`}>
                        {category.name}
                      </span>
                      <ChevronDown
                        size={20}
                        className={`transition-transform duration-200 ${expandedCategory === category.id ? 'rotate-180' : ''}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content - Services List */}
            <div className="lg:col-span-3">
              <div className="space-y-4">
                {serviceCategories.map((category) => (
                  <div key={category.id}>
                    {category.services.map((service) => (
                      <div
                        key={service.id}
                        className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
                      >
                        <button
                          onClick={() => setExpandedService(expandedService === service.id ? null : service.id)}
                          className="w-full p-6 flex items-start justify-between hover:bg-muted/50 transition-colors"
                        >
                          <div className="text-left flex-1">
                            <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                            {expandedService === service.id && (
                              <p className="text-foreground/70 text-sm mt-3">{service.description}</p>
                            )}
                          </div>
                          <ChevronDown
                            size={24}
                            className={`ml-4 flex-shrink-0 text-primary transition-transform duration-200 ${
                              expandedService === service.id ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        
                        {/* Service Details */}
                        {expandedService === service.id && (
                          <div className="px-6 pb-6 pt-0 border-t border-border bg-muted/30">
                            <div className="grid grid-cols-3 gap-4 mt-4">
                              <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Category</p>
                                <p className="text-foreground font-medium">{service.category}</p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Status</p>
                                <p className="text-foreground font-medium">Active</p>
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Learn More</p>
                                <button className="text-primary hover:text-primary/80 font-semibold text-sm">View Details →</button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Results Count */}
              <div className="mt-8 text-center text-foreground/60">
                <p>Showing {serviceCategories.reduce((total, cat) => total + cat.services.length, 0)} services</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
