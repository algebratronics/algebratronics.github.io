import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, ArrowUpRight, Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import { tools } from "@/lib/data/tools"

export const metadata: Metadata = {
  title: "Software Tools - Free Engineering & Business Apps",
  description:
    "Free web apps and software tools by Algebratronics. Use them in your browser or install them on your phone or computer.",
  openGraph: {
    title: "Software Tools - Algebratronics",
    description: "Free web apps and software tools by Algebratronics.",
    url: "https://algebratronics.com/tools",
  },
  alternates: {
    canonical: "https://algebratronics.com/tools",
  },
}

const statusLabel = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming soon",
} as const

export default function ToolsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-[rgba(74,122,74,1)]">
        <div className="container mx-auto px-4 py-20 md:py-28 flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">Software Tools</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl sm:max-w-2xl">
            Free apps we build for engineers, workshops and everyday work. Open them in your browser or install them
            on your phone.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {tools.map((tool) => {
              const available = tool.status !== "coming-soon"
              const card = (
                <div className="h-full flex flex-col bg-card p-6 md:p-8 rounded-2xl shadow-sm border border-border transition-colors group-hover:border-primary">
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                      {tool.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{statusLabel[tool.status]}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">{tool.name}</h2>
                  <p className="text-muted-foreground mb-6 flex-1">{tool.description}</p>
                  {available && (
                    <span className="inline-flex items-center text-primary font-medium">
                      Open tool <ArrowUpRight className="ml-1 h-4 w-4" />
                    </span>
                  )}
                </div>
              )
              // Tools are separate sites, so use a plain link (not client-side routing)
              return available ? (
                <a key={tool.slug} href={`/${tool.slug}/`} className="group block">
                  {card}
                </a>
              ) : (
                <div key={tool.slug} className="opacity-70">
                  {card}
                </div>
              )
            })}
          </div>

          <div className="max-w-3xl mx-auto mt-12 md:mt-16 text-center bg-muted rounded-2xl p-8 md:p-10">
            <Download className="h-8 w-8 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-3">Install on your phone</h2>
            <p className="text-muted-foreground mb-6">
              Open a tool, then choose &quot;Add to Home Screen&quot; (iPhone) or &quot;Install app&quot; (Android and
              desktop). It opens like a normal app.
            </p>
            <h2 className="text-2xl font-bold text-foreground mb-3 mt-8">Need a custom version?</h2>
            <p className="text-muted-foreground mb-6">
              We can adapt any tool to your company, add features, or build a new one for you.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">
                Contact us <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
