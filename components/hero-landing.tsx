"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export function HeroLanding() {
  const router = useRouter()

  const handleScroll = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="pt-32 pb-20 bg-gradient-to-b from-background to-background/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <Badge className="bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20">
              Introducing StreamLine v2.0
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-pretty leading-tight">
              Share Scientific Infrastructure Without Complexity
            </h1>

            <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
              SIES connects labs, universities, and companies so they can share equipment via a single platform. Access
              the infrastructure you need, when you need it.
            </p>

            {/* Benefits */}
            <div className="space-y-3 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span className="text-foreground/80">Faster access to high-value equipment</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span className="text-foreground/80">Transparent booking & usage tracking</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span className="text-foreground/80">Easier collaboration between institutions</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 font-semibold shadow-lg hover:shadow-xl transition-all"
                onClick={() => handleScroll("infra")}
              >
                Use Our Infrastructure
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-semibold border-2 bg-transparent"
                onClick={() => handleScroll("cta")}
              >
                Contact Us
              </Button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="hidden lg:block">
            <Card className="p-6 bg-card border border-border shadow-lg">
              <h3 className="font-semibold text-foreground mb-4">Today's Bookings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <div>
                    <p className="font-medium text-sm">Advanced Microscopy Lab</p>
                    <p className="text-xs text-foreground/50">10:00 AM - 12:00 PM</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded">Active</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <div>
                    <p className="font-medium text-sm">High-Performance Computing</p>
                    <p className="text-xs text-foreground/50">2:00 PM - 4:00 PM</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded">Scheduled</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                  <div>
                    <p className="font-medium text-sm">Biotechnology Suite</p>
                    <p className="text-xs text-foreground/50">5:00 PM - 7:00 PM</p>
                  </div>
                  <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded">Scheduled</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">120+</p>
                  <p className="text-xs text-foreground/60">Devices</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">35</p>
                  <p className="text-xs text-foreground/60">Labs</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">50+</p>
                  <p className="text-xs text-foreground/60">Projects</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
