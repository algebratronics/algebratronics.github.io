import type { Metadata } from "next"
import HomePageClient from "./home-page-client"

export const metadata: Metadata = {
  title: "Algebratronics - Engineering Solutions | CAD, Construction, MEP, Automation | Cairo",
  description:
    "Full-spectrum engineering: CAD design, PCB & embedded systems, construction management, MEP, industrial automation. Building anything on earth from Cairo, Egypt.",
  alternates: {
    canonical: "https://algebratronics.com",
  },
}

export default function Home() {
  return <HomePageClient />
}
