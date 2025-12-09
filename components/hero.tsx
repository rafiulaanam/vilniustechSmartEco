import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 mt-16 bg-gradient-to-br from-primary/5 via-accent/5 to-background">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
          <span className="text-accent text-sm font-semibold">Introducing StreamLine v2.0</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
          Automate Your{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Entire Workflow
          </span>
        </h1>

        <p className="text-xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto leading-relaxed">
          Save hours every week with intelligent automation. StreamLine handles repetitive tasks so your team can focus
          on what matters most.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
            Start Free Trial
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="px-8 bg-transparent">
            Watch Demo
          </Button>
        </div>

        {/* Hero Image Placeholder */}
        <div className="mt-16 rounded-xl border border-border overflow-hidden bg-muted/20 backdrop-blur-sm">
          <div className="aspect-video bg-gradient-to-br from-primary/20 via-accent/15 to-primary/10 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-muted-foreground">Workflow Automation Dashboard Preview</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
