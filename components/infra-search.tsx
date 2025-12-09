"use client"

import { useMemo, useState } from "react"
import { Search, Star } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EQUIPMENT } from "@/data/equipment"

const QUICK_SEARCH_TAGS = ["TOP EQUIPMENTS", "DIGITAL TRANSFORMATION", "ENTITIES"]

export function InfraSearch() {
  const [activeTab, setActiveTab] = useState<"search" | "advanced">("search")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const filteredEquipment = useMemo(() => {
    return EQUIPMENT.filter((equipment) => {
      const query = searchQuery.toLowerCase()

      const matchesSearch =
        query === "" ||
        equipment.title.toLowerCase().includes(query) ||
        equipment.category.toLowerCase().includes(query) ||
        equipment.subcategory.toLowerCase().includes(query) ||
        equipment.detail.toLowerCase().includes(query) ||
        equipment.organization.toLowerCase().includes(query)

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some((tag) => equipment.quickTags.includes(tag))

      return matchesSearch && matchesTags
    })
  }, [searchQuery, selectedTags])

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const handleSearch = () => {
    console.log("[InfraSearch] Search triggered with query:", searchQuery)
  }

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="bg-primary text-primary-foreground py-8 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-pretty mb-6">
            INFRASTRUCTURE &amp; EQUIPMENT SEARCH
          </h1>

          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-primary-foreground/20">
            <button
              onClick={() => setActiveTab("search")}
              className={`pb-3 px-4 font-semibold text-sm transition-all ${
                activeTab === "search"
                  ? "border-b-2 border-primary-foreground text-primary-foreground"
                  : "text-primary-foreground/70 hover:text-primary-foreground"
              }`}
            >
              SEARCH
            </button>
            <button
              onClick={() => setActiveTab("advanced")}
              className={`pb-3 px-4 font-semibold text-sm transition-all ${
                activeTab === "advanced"
                  ? "border-b-2 border-primary-foreground text-primary-foreground"
                  : "text-primary-foreground/70 hover:text-primary-foreground"
              }`}
            >
              ADVANCED SEARCH
            </button>
          </div>

          {/* Search Box */}
          <div className="flex gap-3 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Enter keywords"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              />
            </div>
            <Button
              onClick={handleSearch}
              className="px-8 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg"
            >
              Search
            </Button>
          </div>

          {/* Quick Search Tags */}
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-sm font-semibold text-primary-foreground/80">QUICK SEARCH:</span>
            {QUICK_SEARCH_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all hover:scale-105 ${
                  selectedTags.includes(tag)
                    ? "bg-accent text-accent-foreground"
                    : "bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-background min-h-screen px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-8">
            Showing {filteredEquipment.length} of {EQUIPMENT.length} equipment
            {selectedTags.length > 0 && ` • Filtered by: ${selectedTags.join(", ")}`}
          </p>

          {/* Equipment Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredEquipment.length > 0 ? (
              filteredEquipment.map((equipment) => (
                <div
                  key={equipment.id}
                  className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-border"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-48 bg-muted overflow-hidden group">
                    <img
                      src={equipment.image || "/placeholder.svg"}
                      alt={equipment.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-accent hover:text-accent-foreground transition-all">
                      <Star className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <Link
                      href={`/infra/${equipment.id}`}
                      className="font-semibold text-sm text-card-foreground mb-3 line-clamp-2 hover:text-primary transition-colors block"
                    >
                      {equipment.title}
                    </Link>

                    <div className="space-y-2">
                      <div className="bg-muted rounded p-2 text-xs text-muted-foreground text-center">
                        {equipment.category}
                      </div>
                      <div className="bg-muted rounded p-2 text-xs text-muted-foreground text-center">
                        {equipment.subcategory}
                      </div>
                      <div className="bg-muted rounded p-2 text-xs text-muted-foreground text-center">
                        {equipment.detail}
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground mt-3 text-center">
                      {equipment.organization}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No equipment found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
