import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Zap, Leaf, Beaker, Sun } from "lucide-react"

export default function SmartEcoTechPage() {
  const rdProjects = [
    {
      title: "Implementation of green hydrogen in the transport sector",
      description:
        "Developing sustainable hydrogen solutions to reduce greenhouse gas emissions in transportation and mobility.",
      tags: ["Hydrogen"],
    },
    {
      title: "Climate-neutral solutions for the construction industry",
      description:
        "Innovative building materials and techniques that minimize environmental impact during production and use.",
      tags: ["Materials"],
    },
    {
      title: "Climate-neutral pavements for roads and streets",
      description: "Advanced pavement solutions using recycled materials to reduce carbon footprint in infrastructure.",
      tags: ["Materials", "Environment"],
    },
    {
      title: "Noise barriers from recycled plastic and tyre rubber",
      description: "Circular economy approach converting waste materials into effective acoustic barriers.",
      tags: ["Environment"],
    },
    {
      title: "Advanced biopolymer materials for packaging",
      description: "Sustainable packaging solutions using biodegradable biopolymers to replace conventional plastics.",
      tags: ["Materials"],
    },
    {
      title: "Optimisation of wastewater and sludge treatment",
      description: "Efficient treatment processes reducing environmental impact and enabling resource recovery.",
      tags: ["Environment"],
    },
    {
      title: "Micro/nano structures for efficient energy generation",
      description: "Next-generation materials enabling higher efficiency in solar and renewable energy systems.",
      tags: ["Energy"],
    },
    {
      title: "Smart DC-coupled hybrid powerplant systems",
      description:
        "Intelligent energy systems combining multiple renewable sources for stable, sustainable power generation.",
      tags: ["Energy", "Hydrogen"],
    },
  ]

  const rdDirections = [
    {
      icon: Zap,
      title: "Hydrogen (H₂)",
      description: "Green hydrogen solutions for sustainable transport and energy generation.",
    },
    {
      icon: Leaf,
      title: "Materials",
      description: "New building materials, composites, and biopolymers for climate-neutral production.",
    },
    {
      icon: Beaker,
      title: "Environment",
      description: "Wastewater treatment, air quality, noise reduction, and circular economy solutions.",
    },
    {
      icon: Sun,
      title: "Energy",
      description: "Solar cells, hybrid DC systems, and efficient renewable energy generation.",
    },
  ]

  const stats = [
    { number: "17+", label: "Unique Products" },
    { number: "22", label: "Prototypes" },
    { number: "28", label: "Scientific Publications" },
    { number: "8", label: "Spin-off Companies" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4 text-balance">
              SmartEcoTech – Tech & Sustainable Future
            </h1>
            <p className="text-xl text-foreground/70 mb-8 max-w-3xl mx-auto text-balance">
              A competence centre connecting universities, companies and startups to develop climate-neutral
              technologies and materials. Building the sustainable innovation ecosystem of tomorrow.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              <Badge variant="outline" className="text-sm">
                #Smart
              </Badge>
              <Badge variant="outline" className="text-sm">
                #Eco
              </Badge>
              <Badge variant="outline" className="text-sm">
                #Tech
              </Badge>
            </div>
          </div>

          {/* Hero Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">17+ & 22</div>
              <p className="text-foreground/70">Products & Prototypes</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">28</div>
              <p className="text-foreground/70">Scientific Publications</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">8</div>
              <p className="text-foreground/70">Spin-off Companies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Goals Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Mission & Goals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Environmental Impact Reduction
                </h3>
                <p className="text-foreground/70">
                  We are committed to reducing negative environmental impact and greenhouse-gas emissions through
                  innovative technologies and sustainable materials.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Clean Energy Transition
                </h3>
                <p className="text-foreground/70">
                  Accelerating the transition to clean energy and climate-neutral industry in Lithuania through R&D
                  excellence and practical implementation.
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                Innovation Ecosystem
              </h3>
              <p className="text-foreground/70 mb-6">
                Supporting a climate-neutral, high-value innovation ecosystem by connecting study, science, business and
                startups in a collaborative environment.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-foreground/70">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  University-Industry collaboration
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Startup incubation and support
                </li>
                <li className="flex items-center gap-3 text-foreground/70">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                  Technology commercialization
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Competence Centre Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Competence Centre & Shared Infrastructure</h2>
          <p className="text-center text-foreground/70 mb-12 max-w-3xl mx-auto">
            SmartEcoTech operates across two leading technical universities with shared R&D infrastructure including
            advanced labs, cutting-edge equipment, and pilot production lines with open access for researchers,
            companies, and startups.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">VilniusTech</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground/70">
                  Leading institution providing advanced laboratory facilities, research equipment, and expertise in
                  sustainable technologies and materials science.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold text-sm">Key strengths:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Materials characterization labs</li>
                    <li>• Renewable energy research</li>
                    <li>• Sustainability engineering</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">KTU</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground/70">
                  Major research university contributing specialized facilities, technical expertise, and pilot
                  production infrastructure for technology development and commercialization.
                </p>
                <div className="space-y-2">
                  <p className="font-semibold text-sm">Key strengths:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Pilot production lines</li>
                    <li>• Process engineering</li>
                    <li>• Technology transfer support</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-card rounded-xl p-8 border border-border">
            <h3 className="font-semibold mb-4">Typical Activities & Services</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Prototyping",
                "Pilot Production",
                "Technology Testing",
                "Joint Projects",
                "Equipment Access",
                "Consultation",
                "Incubation",
                "Commercialization",
              ].map((activity) => (
                <div key={activity} className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="text-sm">{activity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* R&D Directions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">R&D Directions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rdDirections.map((direction) => {
              const Icon = direction.icon
              return (
                <Card key={direction.title} className="border-2 hover:border-primary/50 transition-colors">
                  <CardContent className="pt-6 text-center">
                    <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="font-bold text-lg mb-2">{direction.title}</h3>
                    <p className="text-sm text-foreground/70">{direction.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* R&D Projects Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Example R&D Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rdProjects.map((project, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-3">{project.title}</h3>
                  <p className="text-foreground/70 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} className="bg-accent/10 text-accent hover:bg-accent/20">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Results & Impact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Results & Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card rounded-xl p-8 text-center border border-border">
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <p className="text-foreground/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="bg-primary/5 rounded-xl p-8 border border-primary/20">
            <p className="text-foreground/70">
              SmartEcoTech is funded through national and EU recovery funds, enabling collaboration among leading
              universities, innovative companies, SMEs, and innovation agencies. This consortium-based approach ensures
              sustainable development of climate-neutral technologies and creates a vibrant ecosystem for researchers,
              entrepreneurs, and industry partners to co-create solutions for Lithuania's green transition.
            </p>
          </div>
        </div>
      </section>

      {/* Partners & Collaboration Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Partners & Collaboration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4">Our Collaborative Network</h3>
              <p className="text-foreground/70 mb-6">
                SmartEcoTech brings together universities, industry partners, SMEs, innovation agencies, and science
                parks in a collaborative ecosystem dedicated to advancing climate-neutral technologies and materials.
              </p>
              <div className="space-y-2">
                <p className="font-semibold text-sm">Partner categories:</p>
                <div className="flex flex-wrap gap-2">
                  {["Universities", "R&D Companies", "Technology Parks", "Industry Associations", "Startups"].map(
                    (partner) => (
                      <Badge key={partner} variant="secondary" className="text-xs">
                        {partner}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">Who is SmartEcoTech For?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <div>
                    <p className="font-semibold text-sm">Researchers</p>
                    <p className="text-sm text-foreground/70">
                      Looking for advanced infrastructure, collaboration opportunities, and funding for innovation
                      projects.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <div>
                    <p className="font-semibold text-sm">Startups</p>
                    <p className="text-sm text-foreground/70">
                      Needing prototyping support, technical expertise, and pathways to commercialization.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <div>
                    <p className="font-semibold text-sm">Companies</p>
                    <p className="text-sm text-foreground/70">
                      Seeking climate-neutral solutions, R&D partnerships, and access to specialized infrastructure.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl p-12 border border-primary/20 text-center">
            <h2 className="text-4xl font-bold mb-4">Let's Co-Create Climate-Neutral Innovations</h2>
            <p className="text-lg text-foreground/70 mb-8">
              Whether you're a researcher seeking infrastructure, a startup needing support, or a company looking for
              climate-neutral solutions, SmartEcoTech is here to collaborate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Contact the Competence Centre
              </Button>
              <Link href="/infra">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Explore Shared Infrastructure
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
