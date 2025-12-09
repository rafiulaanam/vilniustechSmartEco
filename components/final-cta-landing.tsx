"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export function FinalCTALanding() {
  const router = useRouter()

  return (
    <section id="cta" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/5 border-primary/20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to use or share your infrastructure?</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto mb-8">
            Join the SIES network today and connect with leading research institutions across Navarra.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 font-semibold shadow-lg hover:shadow-xl transition-all"
              onClick={() => router.push("/signup")}
            >
              Get Started Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold border-2 bg-transparent"
              onClick={() => router.push("/signup")}
            >
              Contact Our Team
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
