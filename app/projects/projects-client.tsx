"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, X, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Project, ProjectCategory } from "@/lib/data/projects"

// Map category to tab value
const categoryTabMap: Record<string, string> = {
  "PCB Design": "pcb",
  "CAD/Prototyping": "cad",
  "Embedded Systems": "embedded",
  "Construction Management": "construction",
  MEP: "mep",
  "Industrial Automation": "automation",
  "Engineering Solutions": "solutions",
}

interface ProjectsClientProps {
  projects: Project[]
  categories: readonly ProjectCategory[]
}

export default function ProjectsClient({ projects, categories }: ProjectsClientProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const featuredProjects = projects.filter((p) => p.featured)

  const openLightbox = useCallback((project: Project, startIndex: number = 0) => {
    setSelectedProject(project)
    setCurrentImageIndex(startIndex)
  }, [])

  const closeLightbox = useCallback(() => {
    setSelectedProject(null)
    setCurrentImageIndex(0)
  }, [])

  const getAllImages = (project: Project) => {
    return [project.image, ...(project.gallery || [])]
  }

  const nextImage = useCallback(() => {
    if (!selectedProject) return
    const images = getAllImages(selectedProject)
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }, [selectedProject])

  const prevImage = useCallback(() => {
    if (!selectedProject) return
    const images = getAllImages(selectedProject)
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }, [selectedProject])

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/engineering-projects-pcb-boards-and-3d-printed-pro.jpg"
          alt="Algebratronics engineering projects"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">Our Portfolio</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl sm:max-w-2xl">
            From micro-electronics to mega-structures -- explore the breadth of what we build.
          </p>
        </div>
      </section>

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section className="py-12 md:py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
                <Star className="w-4 h-4" />
                Featured Work
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-foreground">
                Featured Projects
              </h2>
              <p className="text-base md:text-lg text-muted-foreground">
                Our most impactful and innovative engineering solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
              {featuredProjects.map((project) => (
                <FeaturedProjectCard key={project.id} project={project} onOpenGallery={openLightbox} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Projects Gallery */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
              All Projects
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-foreground">
              Browse by Category
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Explore our complete portfolio across every discipline.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="all" className="mb-8 md:mb-12">
              <div className="flex justify-center overflow-x-auto pb-2 -mx-4 px-4">
                <TabsList className="flex flex-wrap gap-1 p-1 rounded-lg bg-muted">
                  <TabsTrigger
                    value="all"
                    className="px-3 py-1.5 text-xs sm:text-sm rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground"
                  >
                    All
                  </TabsTrigger>
                  {categories.map((cat) => (
                    <TabsTrigger
                      key={cat}
                      value={categoryTabMap[cat]}
                      className="px-3 py-1.5 text-xs sm:text-sm rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground"
                    >
                      {cat}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <TabsContent value="all" className="mt-6 md:mt-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} onOpenGallery={openLightbox} />
                  ))}
                </div>
              </TabsContent>

              {categories.map((cat) => (
                <TabsContent key={cat} value={categoryTabMap[cat]} className="mt-6 md:mt-8">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {projects
                      .filter((p) => p.category === cat)
                      .map((project) => (
                        <ProjectCard key={project.id} project={project} onOpenGallery={openLightbox} />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
                Our Approach
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-foreground">
                How We Deliver Excellence
              </h2>
              <p className="text-base md:text-lg text-muted-foreground mb-6">
                Every project -- whether a sensor board or a building -- follows the same commitment to quality.
              </p>
              <div className="space-y-4 md:space-y-6">
                {[
                  {
                    num: "1",
                    title: "Thorough Planning",
                    desc: "Clear objectives, specifications, and realistic timelines before we write a single line of code or pour concrete.",
                  },
                  {
                    num: "2",
                    title: "Quality First",
                    desc: "We source the best components, materials, and talent for every project.",
                  },
                  {
                    num: "3",
                    title: "Expert Execution",
                    desc: "A multidisciplinary team executes each phase with precision and attention to detail.",
                  },
                  {
                    num: "4",
                    title: "Rigorous Testing",
                    desc: "From circuit simulation to load testing, everything is validated before handoff.",
                  },
                ].map((step) => (
                  <div key={step.num} className="flex items-start">
                    <div className="bg-primary/10 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                      <span className="text-primary font-bold text-sm md:text-base">{step.num}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-base md:text-lg text-foreground">{step.title}</h3>
                      <p className="text-muted-foreground text-sm md:text-base">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl mt-8 md:mt-0">
              <Image
                src="/engineering-testing-lab-with-oscilloscope-and-elec.jpg"
                alt="Engineering quality testing"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-card text-card-foreground border-t border-border">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Have a Project in Mind?</h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-xl md:max-w-2xl mx-auto mb-6 md:mb-10">
            Tell us what you need -- we will figure out how to build it.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 md:px-8 w-full sm:w-auto"
              >
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeLightbox()
            if (e.key === "ArrowRight") nextImage()
            if (e.key === "ArrowLeft") prevImage()
          }}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-white/80 z-50 p-2"
            onClick={closeLightbox}
            aria-label="Close gallery"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Previous Button */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80 z-50 p-2 bg-black/50 rounded-full"
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Image Container */}
          <div
            className="relative w-full max-w-5xl h-[70vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={getAllImages(selectedProject)[currentImageIndex] || "/placeholder.svg"}
              alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          {/* Next Button */}
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white/80 z-50 p-2 bg-black/50 rounded-full"
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Project Info & Thumbnails */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-white text-xl font-bold mb-1">{selectedProject.title}</h3>
              <p className="text-white/70 text-sm mb-3">{selectedProject.category}</p>

              {/* Thumbnail Navigation */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {getAllImages(selectedProject).map((img, idx) => (
                  <button
                    key={idx}
                    className={`relative w-16 h-16 rounded overflow-hidden flex-shrink-0 border-2 transition-all ${
                      idx === currentImageIndex ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentImageIndex(idx)
                    }}
                  >
                    <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" sizes="64px" />
                  </button>
                ))}
              </div>

              {/* Image Counter */}
              <p className="text-white/60 text-sm mt-2">
                {currentImageIndex + 1} / {getAllImages(selectedProject).length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Featured Project Card with larger display
function FeaturedProjectCard({
  project,
  onOpenGallery,
}: {
  project: Project
  onOpenGallery: (project: Project, index?: number) => void
}) {
  const [hoveredIndex, setHoveredIndex] = useState(0)
  const allImages = [project.image, ...(project.gallery || [])]
  const hasMultipleImages = allImages.length > 1

  return (
    <Card className="overflow-hidden group h-full bg-card border-border border-2 border-primary/20 shadow-lg">
      <div
        className="relative h-56 sm:h-64 md:h-72 w-full cursor-pointer"
        onClick={() => onOpenGallery(project, hoveredIndex)}
      >
        <Image
          src={allImages[hoveredIndex] || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-all duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Featured Badge */}
        <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
          <Star className="w-3 h-3" />
          Featured
        </div>

        {/* Gallery Count */}
        {hasMultipleImages && (
          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs font-medium px-2 py-1 rounded">
            {allImages.length} images
          </div>
        )}

        {/* Hover Thumbnails */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {allImages.slice(0, 5).map((img, idx) => (
              <button
                key={idx}
                className={`relative w-10 h-10 rounded overflow-hidden border-2 transition-all ${
                  idx === hoveredIndex ? "border-primary scale-110" : "border-white/50"
                }`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onClick={(e) => {
                  e.stopPropagation()
                  onOpenGallery(project, idx)
                }}
              >
                <Image src={img} alt={`Preview ${idx + 1}`} fill className="object-cover" sizes="40px" />
              </button>
            ))}
            {allImages.length > 5 && (
              <div className="w-10 h-10 rounded bg-black/60 flex items-center justify-center text-white text-xs">
                +{allImages.length - 5}
              </div>
            )}
          </div>
        )}
      </div>

      <CardHeader className="p-4 md:p-6">
        <CardTitle className="text-lg md:text-xl text-card-foreground">{project.title}</CardTitle>
        <CardDescription className="text-primary font-medium">{project.category}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0 md:p-6 md:pt-0">
       <p className="text-muted-foreground text-sm sm:text-base">{project.description}</p>
      </CardContent>
    </Card>
  )
}

// Regular Project Card with hover gallery
function ProjectCard({
  project,
  onOpenGallery,
}: {
  project: Project
  onOpenGallery: (project: Project, index?: number) => void
}) {
  const [hoveredIndex, setHoveredIndex] = useState(0)
  const allImages = [project.image, ...(project.gallery || [])]
  const hasMultipleImages = allImages.length > 1

  return (
    <Card className="overflow-hidden group h-full bg-card border-border">
      <div
        className="relative h-48 sm:h-56 md:h-64 w-full cursor-pointer"
        onClick={() => onOpenGallery(project, hoveredIndex)}
      >
        <Image
          src={allImages[hoveredIndex] || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-all duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded flex items-center gap-1">
            <Star className="w-3 h-3" />
            Featured
          </div>
        )}

        {/* Gallery Count */}
        {hasMultipleImages && (
          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs font-medium px-2 py-1 rounded">
            {allImages.length} images
          </div>
        )}

        {/* Hover Thumbnails */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {allImages.slice(0, 4).map((img, idx) => (
              <button
                key={idx}
                className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded overflow-hidden border-2 transition-all ${
                  idx === hoveredIndex ? "border-primary scale-110" : "border-white/50"
                }`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onClick={(e) => {
                  e.stopPropagation()
                  onOpenGallery(project, idx)
                }}
              >
                <Image src={img} alt={`Preview ${idx + 1}`} fill className="object-cover" sizes="40px" />
              </button>
            ))}
            {allImages.length > 4 && (
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-black/60 flex items-center justify-center text-white text-xs">
                +{allImages.length - 4}
              </div>
            )}
          </div>
        )}

        {/* Click to view overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
            Click to view gallery
          </span>
        </div>
      </div>

      <CardHeader className="p-4 md:p-6">
        <CardTitle className="text-lg md:text-xl text-card-foreground">{project.title}</CardTitle>
        <CardDescription className="text-primary">{project.category}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0 md:p-6 md:pt-0">
       <p className="text-muted-foreground text-sm sm:text-base">{project.description}</p>
      </CardContent>
    </Card>
  )
}
