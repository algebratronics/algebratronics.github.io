import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Our Services - Engineering, Construction, MEP & Automation",
  description:
    "Explore Algebratronics' comprehensive engineering services: CAD design, PCB & embedded systems, construction management, MEP, industrial automation, and more.",
  keywords: [
    "CAD design services",
    "PCB design Egypt",
    "embedded systems development",
    "prototyping services",
    "construction management Cairo",
    "MEP engineering",
    "industrial automation",
    "SCADA systems",
    "PLC programming",
    "renewable energy",
    "engineering solutions Egypt",
  ],
  openGraph: {
    title: "Engineering Services - Algebratronics",
    description:
      "Comprehensive engineering solutions: from R&D and prototyping to construction management, MEP, and industrial automation.",
    url: "https://algebratronics.com/services",
  },
  alternates: {
    canonical: "https://algebratronics.com/services",
  },
}

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[300px] sm:h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/engineering-solutions-consultation.jpg"
          alt="Algebratronics engineering services"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">What We Build</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl sm:max-w-2xl">
            From circuit boards to skyscrapers -- we engineer anything on earth.
          </p>
        </div>
      </section>

      {/* R&D and Core Engineering */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
              R&D & Core Engineering
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-foreground">
              Design, Prototype & Develop
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Our founding expertise -- precision CAD, electronics, embedded systems, and rapid prototyping to take ideas from concept to reality.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">
            {coreServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Solutions */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
              Engineering Solutions
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-foreground">
              Full-Scale Engineering Services
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Beyond R&D -- we deliver turnkey solutions in construction, MEP, industrial automation, and more.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">
            {engineeringServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
              Our Process
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-foreground">How We Work</h2>
            <p className="text-base md:text-lg text-muted-foreground">
              A streamlined process that scales from a single PCB to a full construction project.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 hidden md:block" />
              <div className="space-y-8 md:space-y-12 relative">
                {processSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center gap-4 md:gap-8 ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="md:w-1/2 relative w-full">
                      <div className="bg-card p-6 md:p-8 rounded-2xl shadow-md relative z-10 border border-border">
                        <div className="bg-primary/10 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center mb-3 md:mb-4">
                          <span className="text-primary font-bold text-lg md:text-xl">{index + 1}</span>
                        </div>
                        <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-4 text-card-foreground">{step.title}</h3>
                        <p className="text-muted-foreground text-sm sm:text-base">{step.description}</p>
                      </div>
                      <div className="absolute top-1/2 left-0 md:left-auto md:right-0 transform translate-y-[-50%] translate-x-[-50%] md:translate-x-[50%] w-6 h-6 bg-primary rounded-full border-4 border-background z-20 hidden md:block" />
                    </div>
                    <div className="md:w-1/2 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center max-w-6xl mx-auto">
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
              <Image
                src="/high-quality-engineering-prototype-and-3d-printed-.jpg"
                alt="Engineering quality at Algebratronics"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
                Why Choose Us
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-6 text-foreground">
                The Algebratronics Difference
              </h2>
              <p className="text-base md:text-lg text-muted-foreground mb-5 md:mb-8">
                One team that speaks every engineering language -- electronics, mechanical, civil, and software.
              </p>
              <div className="space-y-4 md:space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-base md:text-lg text-foreground">{benefit.title}</h3>
                      <p className="text-muted-foreground text-sm sm:text-base">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-card text-card-foreground border-t border-border">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">Ready to Start Your Project?</h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-xl md:max-w-2xl mx-auto mb-6 md:mb-10">
            Whether it is a PCB prototype or a full-scale construction project, we have got you covered. Contact us for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 md:px-8 w-full sm:w-auto"
              >
                Get a Free Quote
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Service Card Component
function ServiceCard({ service }: { service: typeof coreServices[number] }) {
  return (
    <div
      id={service.id}
      className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group scroll-mt-24 border border-border"
    >
      <div className="relative h-48 md:h-56 overflow-hidden">
        <Image
          src={service.image || "/placeholder.svg"}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-card-foreground">{service.title}</h3>
        <p className="text-muted-foreground mb-5 md:mb-6 text-sm sm:text-base">{service.description}</p>
        <Link href="/contact">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full">
            Get a Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}

// ============================================
// CORE R&D SERVICES - Edit here
// ============================================
const coreServices = [
  {
    id: "cad-cam",
    title: "CAD & CAM Design",
    description:
      "Expert 3D modeling, drafting, and manufacturing solutions using Fusion 360 and SolidWorks. Precision technical drawings and production-ready designs.",
    image: "/3d-cad-design-software-with-mechanical-parts-on-sc.jpg",
  },
  {
    id: "pcb",
    title: "PCB Design & Embedded Systems",
    description:
      "Custom PCB layout, microcontroller programming (Arduino, ESP32, STM32), and embedded firmware. Complete electronic systems from schematic to prototype.",
    image: "/pcb-circuit-board-design-and-electronic-components.jpg",
  },
  {
    id: "prototyping",
    title: "Prototyping & Manufacturing",
    description:
      "Rapid prototyping with 3D printing, CNC machining, and laser cutting. We validate and iterate designs fast so you ship with confidence.",
    image: "/3d-printing-prototype-mechanical-assembly.jpg",
  },
  {
    id: "analysis",
    title: "Mechanical & Electrical Analysis",
    description:
      "FEA, thermal, and circuit simulation to ensure your designs perform under real-world conditions before manufacturing.",
    image: "/engineering-simulation-software-stress-analysis.jpg",
  },
]

// ============================================
// ENGINEERING SOLUTIONS - Edit here
// ============================================
const engineeringServices = [
  {
    id: "construction",
    title: "Construction Management",
    description:
      "End-to-end project management for residential, commercial, and industrial buildings. Scheduling, cost control, quality assurance, and site supervision.",
    image: "/construction-management-site-engineer.jpg",
  },
  {
    id: "mep",
    title: "MEP Engineering",
    description:
      "Mechanical, electrical, and plumbing design for buildings and facilities. HVAC systems, power distribution, fire protection, and smart building integration.",
    image: "/mep-mechanical-electrical-plumbing-systems.jpg",
  },
  {
    id: "automation",
    title: "Industrial Automation & SCADA",
    description:
      "PLC programming, SCADA systems, robotic integration, and process automation. We modernize factories and optimize production lines for Industry 4.0.",
    image: "/industrial-automation-plc-robotics.jpg",
  },
  {
    id: "energy",
    title: "Renewable Energy & Power Systems",
    description:
      "Solar PV design and installation, energy audits, power system analysis, and grid-tie solutions. Sustainable engineering for a greener future.",
    image: "/renewable-energy-solar-engineering.jpg",
  },
]

// ============================================
// PROCESS STEPS - Edit here
// ============================================
const processSteps = [
  {
    title: "Discovery & Consultation",
    description:
      "We start by understanding your goals, constraints, and timeline. Whether you need a circuit board or a building, it begins with listening.",
  },
  {
    title: "Design & Engineering",
    description:
      "Our multidisciplinary team creates detailed designs, schematics, blueprints, or 3D models -- incorporating your feedback at every stage.",
  },
  {
    title: "Prototyping & Validation",
    description:
      "We build, test, and iterate. For electronics that means working prototypes; for construction that means detailed shop drawings and simulations.",
  },
  {
    title: "Execution & Delivery",
    description:
      "From PCB fabrication to site supervision, we manage execution with strict quality control and transparent communication.",
  },
  {
    title: "Support & Maintenance",
    description:
      "Our relationship does not end at delivery. We provide documentation, training, maintenance, and ongoing engineering support.",
  },
]

// ============================================
// BENEFITS - Edit here
// ============================================
const benefits = [
  {
    title: "Multidisciplinary Team",
    description: "Electronics, mechanical, civil, and software engineers under one roof -- no outsourcing headaches.",
  },
  {
    title: "End-to-End Capability",
    description: "From a napkin sketch to a finished product or building, we handle every phase in-house.",
  },
  {
    title: "Transparent Communication",
    description: "Regular updates, shared dashboards, and open channels keep you informed 24/7.",
  },
  {
    title: "On-Time, On-Budget",
    description: "We pride ourselves on realistic timelines, honest estimates, and delivering as promised.",
  },
  {
    title: "Competitive Pricing",
    description: "Cairo-based operations mean world-class engineering at a fraction of the cost.",
  },
]
