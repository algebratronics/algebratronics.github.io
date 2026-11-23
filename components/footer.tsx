import Link from "next/link"
import { Cpu, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border">
      <div className="container py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {/* Company Info */}
          <div className="text-center sm:text-left">
            <Link href="/" className="flex items-center gap-2 mb-4 sm:mb-6 justify-center sm:justify-start">
              <Cpu className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold text-foreground">Algebratronics</span>
            </Link>
            <p className="text-muted-foreground mb-6 text-sm sm:text-base">
              Your trusted partner for CAD design, programming, and prototyping solutions. Engineering excellence since
              day one.
            </p>
            <div className="flex space-x-4 justify-center sm:justify-start">
              <Link
                href="https://www.facebook.com/profile.php?id=61551076610918"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="https://www.linkedin.com/company/107310123"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Our Services</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link
                  href="/services#cad-cam"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  CAD & CAM Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services#pcb"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  PCB Design & Embedded Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/services#prototyping"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Prototyping & Manufacturing
                </Link>
              </li>
              <li>
                <Link
                  href="/services#analysis"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Engineering Analysis
                </Link>
              </li>
              <li>
                <Link
                  href="/services#construction"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Construction Management
                </Link>
              </li>
              <li>
                <Link
                  href="/services#mep"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  MEP Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/services#automation"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Industrial Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Software Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground text-sm sm:text-base hover:text-primary transition-colors inline-block"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Contact Information</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start justify-center sm:justify-start">
                <MapPin className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm sm:text-base text-left">
                  Apartment 3, 28 Makram Ebeid, Al Mintaqah as Sadisah, Nasr City, Cairo Governorate 4450309
                </span>
              </li>
              <li className="flex items-start justify-center sm:justify-start">
                <Phone className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm sm:text-base">+201145960473</span>
              </li>
              <li className="flex items-start justify-center sm:justify-start">
                <Mail className="h-5 w-5 text-primary mr-3 mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm sm:text-base">contact@algebratronics.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <Link href="/contact#quote-form">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full transition-all duration-300">
                  Get a Free Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 sm:mt-10 pt-6 text-center text-muted-foreground text-sm max-w-6xl mx-auto">
          <p>&copy; {new Date().getFullYear()} Algebratronics. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
