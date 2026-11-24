// Software tools listed on /tools.
// Each tool is its own public GitHub repo with Pages turned on, so it is served
// at algebratronics.com/<repo>/ automatically. To add a tool, add one entry here.

export type Tool = {
  slug: string // GitHub repo name = URL path
  name: string
  description: string
  category: string
  status: "live" | "beta" | "coming-soon"
}

export const tools: Tool[] = [
  {
    slug: "workshop-stock",
    name: "Workshop Stock",
    description: "Track workshop materials, parts and stock levels.",
    category: "Workshop",
    status: "beta",
  },
  {
    slug: "home-finance",
    name: "Home Finance",
    description: "Simple household budgeting and expense tracking.",
    category: "Personal",
    status: "beta",
  },
  {
    slug: "residential-building-app",
    name: "Residential Building",
    description: "Tools for managing a residential building: flats, services and shared costs.",
    category: "Property",
    status: "beta",
  },
  {
    slug: "family-health-assistant",
    name: "Family Health Assistant",
    description:
      "Family medicines, daily doses and the home pharmacy in one place, encrypted with the family's own key.",
    category: "Health",
    status: "beta",
  },
]
