"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

export default function ClientsPage() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    clientName: "",
    projectDescription: "",
    infrastructureUsed: "",
    feedback: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    const newErrors: Record<string, string> = {}
    if (!formData.clientName.trim()) {
      newErrors.clientName = "Client name is required"
    }
    if (!formData.projectDescription.trim()) {
      newErrors.projectDescription = "Project description is required"
    }
    if (!formData.infrastructureUsed.trim()) {
      newErrors.infrastructureUsed = "Infrastructure used is required"
    }
    if (!formData.feedback.trim()) {
      newErrors.feedback = "Feedback is required"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Clear errors and show success
    setErrors({})
    toast({
      title: "Feedback Submitted!",
      description: "Thank you! Your feedback has been saved for demonstration purposes.",
    })

    // Reset form
    setFormData({
      clientName: "",
      projectDescription: "",
      infrastructureUsed: "",
      feedback: "",
    })
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">Partners & Clients</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This page is used to collect feedback from organizations using the SIES infrastructure. Your insights help
              us improve our services and better support your projects.
            </p>
          </div>

          {/* Example Feedback Cards */}
          <div className="mb-12 space-y-4">
            <h2 className="mb-6 text-2xl font-semibold text-foreground">Recent Feedback</h2>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">TechCorp Solutions</CardTitle>
                <CardDescription>E-commerce Platform Migration</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  "The cloud infrastructure provided exceptional uptime and scalability. Our platform handled 10x
                  traffic during peak season without any issues."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">EduLearn Institute</CardTitle>
                <CardDescription>Online Learning Management System</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  "The database infrastructure was easy to set up and manage. Real-time collaboration features work
                  flawlessly for our 5,000+ students."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">HealthFirst Clinic</CardTitle>
                <CardDescription>Patient Management System</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  "Security and compliance features met all our healthcare requirements. The support team was responsive
                  and knowledgeable throughout deployment."
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Feedback Form */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-2xl">Submit Your Feedback</CardTitle>
              <CardDescription>
                Share your experience with our infrastructure and help us serve you better.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="clientName">
                    Client Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="clientName"
                    placeholder="Enter your organization name"
                    value={formData.clientName}
                    onChange={(e) => handleChange("clientName", e.target.value)}
                    className={errors.clientName ? "border-destructive" : ""}
                  />
                  {errors.clientName && <p className="text-sm text-destructive">{errors.clientName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectDescription">
                    Project Description <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="projectDescription"
                    placeholder="Briefly describe your project"
                    value={formData.projectDescription}
                    onChange={(e) => handleChange("projectDescription", e.target.value)}
                    rows={4}
                    className={errors.projectDescription ? "border-destructive" : ""}
                  />
                  {errors.projectDescription && <p className="text-sm text-destructive">{errors.projectDescription}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="infrastructureUsed">
                    Infrastructure Used <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.infrastructureUsed}
                    onValueChange={(value) => handleChange("infrastructureUsed", value)}
                  >
                    <SelectTrigger
                      id="infrastructureUsed"
                      className={errors.infrastructureUsed ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select infrastructure type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cloud-hosting">Cloud Hosting</SelectItem>
                      <SelectItem value="database">Database Infrastructure</SelectItem>
                      <SelectItem value="storage">Storage Solutions</SelectItem>
                      <SelectItem value="compute">Compute Resources</SelectItem>
                      <SelectItem value="networking">Networking Services</SelectItem>
                      <SelectItem value="multiple">Multiple Services</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.infrastructureUsed && <p className="text-sm text-destructive">{errors.infrastructureUsed}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback">
                    Feedback <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="feedback"
                    placeholder="Share your experience, suggestions, or any issues you encountered"
                    value={formData.feedback}
                    onChange={(e) => handleChange("feedback", e.target.value)}
                    rows={6}
                    className={errors.feedback ? "border-destructive" : ""}
                  />
                  {errors.feedback && <p className="text-sm text-destructive">{errors.feedback}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Submit Feedback
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </main>
  )
}
