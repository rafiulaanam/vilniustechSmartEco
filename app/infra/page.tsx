'use client'

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InfraSearch } from "@/components/infra-search"

export default function InfraPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <InfraSearch />
      <Footer />
    </main>
  )
}
