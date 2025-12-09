"use client"

import type React from "react"
import { useState } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Mail, ArrowRight } from "lucide-react"
import { EQUIPMENT, type Equipment, getEquipmentById } from "@/data/equipment"

export default function EquipmentDetailPage() {
  const params = useParams()
  const idParam = params?.id
  const id = idParam ? Number(idParam) : NaN
  const equipment = Number.isNaN(id) ? undefined : getEquipmentById(id)

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-12">
        {!equipment ? (
          <div className="flex items-center justify-center min-h-[60vh]">
            <p className="text-muted-foreground text-lg">Equipment not found</p>
          </div>
        ) : (
          <EquipmentDetailContent equipment={equipment} />
        )}
      </div>

      <Footer />
    </main>
  )
}

function EquipmentDetailContent({ equipment }: { equipment: Equipment }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    usageDetails: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      alert("Your inquiry has been submitted successfully!")
      setFormData({ name: "", phone: "", email: "", company: "", usageDetails: "" })
    }, 1000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
          <h1 className="text-2xl font-bold text-card-foreground mb-6">
            {equipment.title}
          </h1>

          <div className="space-y-4 text-sm">
            <div>
              <p className="text-muted-foreground font-semibold">Manufacturer:</p>
              <p className="text-card-foreground">{equipment.manufacturer}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-semibold">Model:</p>
              <p className="text-card-foreground">{equipment.model}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-semibold">Location:</p>
              <p className="text-card-foreground">{equipment.location}</p>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-muted-foreground font-semibold mb-3">Description:</p>
              <p className="text-card-foreground leading-relaxed">
                {equipment.description}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {equipment.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block bg-muted text-muted-foreground text-xs font-semibold px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg flex items-center justify-center gap-2">
            <span>I am interested</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="mt-8 bg-card rounded-lg p-6 shadow-sm border border-border text-center">
          <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-lg font-bold text-card-foreground mb-2">
            Send us your request
          </h3>
          <p className="text-sm text-muted-foreground">
            If you have queries about this equipment, please fill in this form.
            We will get back to you as soon as possible.
          </p>
        </div>
      </div>

      {/* Right Side - Image and Form */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-muted rounded-lg overflow-hidden shadow-lg border border-border h-80">
          <img
            src={equipment.image || "/placeholder.svg"}
            alt={equipment.title}
            className="w-full h-full object-cover"
          />
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg p-8 shadow-sm border border-border">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Name and Surname *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted text-card-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-card-foreground mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted text-card-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-card-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted text-card-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Name of your Entity/Company *
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted text-card-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="Your organization name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-card-foreground mb-2">
                Usage Details *
              </label>
              <textarea
                name="usageDetails"
                value={formData.usageDetails}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-muted text-card-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                placeholder="Please describe how you plan to use this equipment..."
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
            >
              <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
