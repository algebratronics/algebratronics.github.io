import type { Metadata } from "next"
import { projects, projectCategories } from "@/lib/data/projects"
import ProjectsClient from "./projects-client"

export const metadata: Metadata = {
  title: "Portfolio - Engineering, Construction & Automation Projects",
  description:
    "Browse Algebratronics' portfolio: PCB designs, CAD prototypes, embedded systems, construction management, MEP, and industrial automation projects.",
  keywords: [
    "engineering portfolio",
    "PCB design projects",
    "CAD prototyping examples",
    "embedded systems projects",
    "construction management portfolio",
    "MEP engineering projects",
    "industrial automation projects",
    "SCADA systems",
  ],
  openGraph: {
    title: "Engineering Portfolio - Algebratronics",
    description: "Explore our portfolio of successful projects across every engineering discipline.",
    url: "https://algebratronics.com/projects",
  },
  alternates: {
    canonical: "https://algebratronics.com/projects",
  },
}

export default function ProjectsPage() {
  return <ProjectsClient projects={projects} categories={projectCategories} />
}
