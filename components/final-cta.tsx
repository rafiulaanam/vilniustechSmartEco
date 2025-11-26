import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/5 via-accent/5 to-background p-12 md:p-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-balance">Ready to Transform Your Workflow?</h2>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Join thousands of teams already saving hours every week. Try StreamLine free for 14 days.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 bg-transparent">
              Schedule Demo
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  )
}
