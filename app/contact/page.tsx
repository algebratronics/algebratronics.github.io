import type { Metadata } from "next"
import { ContactContent } from "./contact-client"

export const metadata: Metadata = {
  title: "Contact Us - Get a Free Quote",
  description:
    "Contact Algebratronics for engineering inquiries and free quotes. Located in Nasr City and 10th of Ramadan City, Cairo. Call +201145960473 or email contact@algebratronics.com.",
  keywords: [
    "contact Algebratronics",
    "engineering quote Egypt",
    "CAD design quote",
    "PCB design inquiry",
    "engineering services Cairo",
    "Nasr City engineering",
  ],
  openGraph: {
    title: "Contact Algebratronics - Get a Free Quote",
    description:
      "Get in touch with Algebratronics for your engineering needs. Free consultations and quotes available.",
    url: "https://algebratronics.com/contact",
  },
  alternates: {
    canonical: "https://algebratronics.com/contact",
  },
}

export default function ContactPage() {
  return <ContactContent />
}
