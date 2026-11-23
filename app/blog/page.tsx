import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, Calendar, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { blogPosts } from "@/lib/data/blog"

export const metadata: Metadata = {
  title: "Blog - Engineering Insights & Tutorials",
  description:
    "Read the latest articles on CAD design, PCB design, embedded systems, and prototyping from Algebratronics engineering experts.",
  keywords: [
    "engineering blog",
    "CAD design tutorials",
    "PCB design tips",
    "embedded systems guide",
    "Fusion 360 tutorials",
    "ESP32 projects",
    "Arduino tutorials",
  ],
  openGraph: {
    title: "Blog - Algebratronics Engineering Insights",
    description:
      "Expert articles on CAD design, PCB design, embedded systems, and prototyping.",
    url: "https://algebratronics.com/blog",
  },
  alternates: {
    canonical: "https://algebratronics.com/blog",
  },
}

export default function BlogPage() {
  // Sort posts by date (newest first)
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[350px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/engineering-cad-design-and-pcb-boards-on-desk.jpg"
          alt="Engineering blog"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            Engineering Blog
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl sm:max-w-2xl">
            Insights, tutorials, and best practices from our engineering team.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {sortedPosts.map((post) => (
                <Card
                  key={post.id}
                  className="overflow-hidden group h-full bg-card border-border hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 sm:h-52 w-full">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <CardHeader className="p-4 md:p-6">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {post.author}
                      </span>
                    </div>
                    <CardTitle className="text-lg md:text-xl text-card-foreground line-clamp-2">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 md:p-6 md:pt-0">
                    <CardDescription className="text-muted-foreground text-sm sm:text-base line-clamp-3">
                      {post.excerpt}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="p-4 md:p-6 pt-0">
                    <Link href={`/blog/${post.slug}`} className="w-full">
                      <Button
                        variant="outline"
                        className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                      >
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Need Help With Your Project?
          </h2>
          <p className="text-primary-foreground/80 text-sm sm:text-base md:text-lg max-w-xl md:max-w-2xl mx-auto mb-6">
            Our team of experts is ready to help you bring your ideas to life.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Contact Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
