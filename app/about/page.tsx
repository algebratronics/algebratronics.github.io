import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, CheckCircle, Award, Clock, Target, Eye, Lightbulb, Cog, CircuitBoard, Facebook, Linkedin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { teamMembers, getSocialIcon } from "@/lib/data/team"

export const metadata: Metadata = {
  title: "About Us - Our Story & Team",
  description:
    "Learn about Algebratronics' history, mission, and meet our expert team. Engineering excellence in CAD design and embedded systems.",
  keywords: [
    "Algebratronics team",
    "Ahmed Ali engineer",
    "CAD design experts",
    "embedded systems team",
    "engineering company Egypt",
  ],
  openGraph: {
    title: "About Algebratronics - Our Story & Team",
    description:
      "Meet the expert team behind Algebratronics. We deliver engineering excellence across multiple disciplines.",
    url: "https://algebratronics.com/about",
  },
  alternates: {
    canonical: "https://algebratronics.com/about",
  },
}

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section - Updated content */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image
          src="/images/whatsapp-20image-202025-12-03-20at-207.jpeg"
          alt="Engineering team"
          fill
          className="object-cover"
          priority
        />
        <div className="relative z-20 container mx-auto px-4 h-full flex justify-center items-center text-center flex-col my-0">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Algebratronics</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Engineering excellence through innovation, precision, and unwavering commitment to our clients.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section - Updated content */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 rounded-full text-sm font-medium mb-4">
              Who We Are
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">About Our Company</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg">
             At Algebratronics, we don't just design; we engineer certainty. As a multidisciplinary powerhouse, we provide end-to-end integrated engineering solutions where precision meets innovation. Our methodology is built on a "Digital First" approach, ensuring that every project is rigorously tested in a virtual environment before a single stone is laid or a circuit is powered.

Our Core Edge: Simulation-Driven Excellence
We bridge the gap between concept and reality through advanced Simulation and Multi-Iteration Testing. By utilizing the industry's most powerful engineering suites, we eliminate risks and optimize outcomes before entering physical production. This ensures that your first prototype is nearly production-ready, saving time and capital.

BIM & Revit Mastery: We leverage Building Information Modeling (BIM) and Autodesk Revit to create high-fidelity 3D digital twins, ensuring perfect coordination between Architecture, Structure, and MEP systems.

Precision CAD & CAE: From complex mechanical components to industrial layouts, our CAD designs undergo rigorous stress and flow analysis to guarantee structural integrity.

Smart Embedded Systems: Our team develops cutting-edge Embedded Systems and Industrial Automation solutions, simulated and debugged across countless scenarios to ensure flawless real-time performance in the field.

End-to-End Integration: Whether it's Construction Management or Smart Factory Solutions, we deliver a seamless transition from the digital drawing board to the physical site.

Why Algebratronics?
Because we believe in Validation before Execution. By combining the analytical power of Algebra with the dynamic world of Electronics and Construction, we deliver sustainable, cost-effective, and future-proof solutions that stand the test of time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-gray-50 dark:bg-gray-800 p-10 rounded-2xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="bg-teal-100 dark:bg-teal-900 w-14 h-14 rounded-full flex items-center justify-center mr-4">
                  <Target className="h-7 w-7 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                We aim to deliver high-quality engineering solutions with precision and efficiency. We are committed to:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    Creating innovative and functional designs that solve real-world engineering challenges
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    Fostering a culture of excellence, continuous learning, and technical innovation
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    Building lasting relationships with clients through transparent communication and quality
                    deliverables
                  </p>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-10 rounded-2xl shadow-md">
              <div className="flex items-center mb-6">
                <div className="bg-teal-100 dark:bg-teal-900 w-14 h-14 rounded-full flex items-center justify-center mr-4">
                  <Eye className="h-7 w-7 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Expertise</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                Our team brings specialized expertise across multiple engineering disciplines:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    CAD & CAM - Professional 3D modeling, drafting, and manufacturing solutions using Fusion 360
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    Embedded Systems & PCB Design - Custom PCB layout, microcontroller programming, and electronics
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    Prototyping & Product Development - From concept to working prototype
                  </p>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-teal-500 mr-3 mt-1 flex-shrink-0" />
                  <p className="text-gray-700 dark:text-gray-300">
                    Mechanical & Electrical Analysis - Simulation for structural, thermal, and electrical performance
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-teal-50 dark:bg-teal-900/30 p-8 rounded-2xl max-w-3xl mx-auto">
              <div className="bg-teal-100 dark:bg-teal-900 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-7 w-7 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Our Approach</h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg mb-6">
                We believe that successful engineering is built on a foundation of collaboration, innovation, and
                attention to detail. By combining traditional craftsmanship with cutting-edge technology, we deliver
                solutions that exceed expectations.
              </p>
              <Link href="/contact">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white font-semibold">
                  Partner With Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section - Updated content */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 rounded-full text-sm font-medium mb-4">
              Our Values
            </div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">What Drives Us</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg">
              Our core values guide everything we do, from how we interact with clients to how we approach each project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="bg-teal-100 dark:bg-teal-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Excellence</h3>
              <p className="text-gray-700 dark:text-gray-300">
                We strive for excellence in every aspect of our work, from design to delivery.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="bg-teal-100 dark:bg-teal-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <CircuitBoard className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Precision</h3>
              <p className="text-gray-700 dark:text-gray-300">
                We conduct our work with precision and attention to the smallest details.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="bg-teal-100 dark:bg-teal-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Cog className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Innovation</h3>
              <p className="text-gray-700 dark:text-gray-300">
                We embrace new technologies and methods to deliver innovative solutions.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="bg-teal-100 dark:bg-teal-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Reliability</h3>
              <p className="text-gray-700 dark:text-gray-300">
                We deliver on our promises, meeting deadlines and exceeding expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - Updated with founders */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Our Team
            </div>
            <h2 className="text-4xl font-bold mb-6 text-foreground">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg">
              Our experienced team brings expertise and passion to every project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border"
              >
                <div className="relative w-full aspect-square overflow-hidden">
                  <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover object-center" />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-2 text-card-foreground">{member.name}</h3>
                  <p className="text-primary mb-4">{member.position}</p>
                  <p className="text-muted-foreground mb-6">{member.bio}</p>
                  <div className="flex justify-center space-x-4">
                    {member.social.map((social, idx) => {
                      const Icon = getSocialIcon(social.platform)
                      return (
                        <Link
                          key={idx}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Icon className="h-5 w-5" />
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Updated stats */}
      <section className="py-16 bg-teal-600 dark:bg-teal-700">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            <div className="p-6">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <p className="text-teal-100 font-medium">Projects Completed</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-white mb-2">2+</div>
              <p className="text-teal-100 font-medium">Years Experience</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-white mb-2">10+</div>
              <p className="text-teal-100 font-medium">Expert Engineers</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <p className="text-teal-100 font-medium">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Updated CTA */}
      <section className="py-20 bg-gray-900 dark:bg-black text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Contact us today to discuss your project needs and discover how Algebratronics can bring your ideas to life.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8">
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/projects">
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white/10 font-semibold px-8 bg-transparent"
              >
                View Our Portfolio
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
