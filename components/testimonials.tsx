import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Product Manager at TechCorp",
    company: "TechCorp",
    content: "StreamLine has been a game-changer for our team. We're now completing projects 40% faster than before.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Operations Director at CloudScale",
    company: "CloudScale",
    content:
      "The automation capabilities are incredible. We've eliminated manual data entry entirely and freed up our team for strategic work.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Williams",
    role: "CEO at StartupHub",
    company: "StartupHub",
    content: "Switching to StreamLine was the best decision we made this year. Highly recommend to any growing team.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Loved by Teams Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of companies that have transformed their workflows
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-8 border border-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
