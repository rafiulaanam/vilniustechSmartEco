import { Card } from "@/components/ui/card"
import { TrendingUp, BarChart3, FileCheck, Users, Leaf } from "lucide-react"

const benefits = [
  {
    icon: TrendingUp,
    title: "Optimised Equipment Utilisation",
    description: "Increase equipment usage rates and maximize ROI on expensive infrastructure investments",
  },
  {
    icon: BarChart3,
    title: "Shared Costs & Better ROI",
    description: "Distribute infrastructure costs across multiple institutions for improved financial efficiency",
  },
  {
    icon: FileCheck,
    title: "Transparent Reporting for Grants",
    description: "Detailed tracking and reporting capabilities for research grants and funding agencies",
  },
  {
    icon: Users,
    title: "Support Cross-Institution Projects",
    description: "Enable collaborative research initiatives that require access to diverse equipment",
  },
  {
    icon: Leaf,
    title: "Environmentally Responsible Use",
    description: "Reduce environmental impact by minimizing duplicate equipment and unnecessary purchases",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Key Benefits for Institutions and Researchers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <Icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-foreground/70">{benefit.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
