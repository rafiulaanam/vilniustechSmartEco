import { Card } from "@/components/ui/card"
import { Zap, Shield, Gauge } from "lucide-react"

const features = [
  {
    id: 1,
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Execute workflows in milliseconds. Our optimized engine processes millions of automations daily without breaking a sweat.",
  },
  {
    id: 2,
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-level encryption and compliance certifications. Your data stays safe with SOC 2 Type II and GDPR compliance.",
  },
  {
    id: 3,
    icon: Gauge,
    title: "Smart Scaling",
    description: "Automatically scales with your needs. Handle 10 workflows or 10,000 without configuration changes.",
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-muted/30 to-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to automate your team's workflow and drive efficiency
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.id}
                className="p-8 border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center mb-4">
                  <Icon className="text-primary-foreground h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
