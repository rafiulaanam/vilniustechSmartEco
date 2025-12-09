import { Card } from "@/components/ui/card"
import { Microscope, Cpu, FlaskConical, Hammer } from "lucide-react"

const infrastructureItems = [
  {
    icon: Microscope,
    title: "Advanced Microscopy",
    description: "High-resolution imaging and analysis equipment for research and development",
  },
  {
    icon: Cpu,
    title: "High-Performance Computing",
    description: "Powerful computational resources for data analysis and simulations",
  },
  {
    icon: FlaskConical,
    title: "Biotechnology & Life Sciences",
    description: "Specialized equipment for biological research and experimentation",
  },
  {
    icon: Hammer,
    title: "Materials & Testing Labs",
    description: "Advanced tools for material characterization and quality testing",
  },
]

export function InfrastructureSection() {
  return (
    <section id="infra" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Scientific Infrastructure</h2>
          <p className="text-foreground/70 max-w-2xl">
            SIES provides access to cutting-edge laboratory infrastructure across Navarra. Our platform enables seamless
            sharing of expensive and specialized equipment between institutions, optimizing utilization and driving
            innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infrastructureItems.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <Icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/70">{item.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
