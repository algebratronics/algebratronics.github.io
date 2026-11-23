"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, CheckCircle, ChevronRight, Eye, Lightbulb, Cpu, CircuitBoard, Cog, Target } from "lucide-react"
import { motion } from "framer-motion"
import { AnimatedButton } from "@/components/ui/animated-button"
import { HoverButton } from "@/components/ui/hover-button"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerIn } from "@/components/animations/stagger-in"
import { ScaleIn } from "@/components/animations/scale-in"
import { HoverCard } from "@/components/animations/hover-card"
import { CountUp } from "@/components/animations/count-up"
import { ScrollProgress } from "@/components/animations/scroll-progress"

export default function HomePageClient() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden h-[600px] md:h-[700px] lg:h-[800px]">
        <div className="absolute inset-0 flex">
          {[
            { src: "/hero-panel-cad.jpg", alt: "CAD & 3D Design" },
            { src: "/hero-panel-pcb.jpg", alt: "PCB & Embedded Systems" },
            { src: "/hero-panel-construction.jpg", alt: "Construction Management" },
            { src: "/hero-panel-mep.jpg", alt: "MEP Engineering" },
            { src: "/hero-panel-automation.jpg", alt: "Industrial Automation" },
          ].map((panel, i) => (
            <div key={i} className="relative flex-1 overflow-hidden">
              <Image
                src={panel.src}
                alt={panel.alt}
                fill
                priority={i < 2}
                className="object-cover"
                sizes="20vw"
                quality={85}
              />
              {i < 4 && (
                <div className="absolute right-0 top-0 bottom-0 w-px bg-white/10 z-20" />
              )}
            </div>
          ))}
        </div>

        <div className="absolute inset-0 bg-black/55 z-10" />

        <div className="absolute inset-0 z-30 flex items-center justify-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block px-4 py-2 bg-primary/90 text-primary-foreground rounded-full text-sm font-medium mb-4"
              >
                Engineering Excellence
              </motion.div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 drop-shadow-md">
                Welcome to <span className="text-primary">Algebratronics</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 md:mb-10 max-w-xl md:max-w-2xl mx-auto drop-shadow-md">
                Engineering anything on earth -- from circuit boards to buildings, prototypes to production lines.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link href="/services" className="w-full sm:w-auto">
                  <AnimatedButton
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 sm:px-8 w-full sm:w-auto"
                    hoverEffect="lift"
                    iconAnimation={true}
                  >
                    Explore Services
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </AnimatedButton>
                </Link>
                <Link href="/projects" className="w-full sm:w-auto">
                  <HoverButton
                    size="lg"
                    variant="outline"
                    className="bg-white/10 text-white border-white/50 hover:bg-white hover:text-black font-semibold px-6 sm:px-8 w-full sm:w-auto backdrop-blur-sm"
                    hoverEffect="glow"
                    rippleColor="rgba(255, 255, 255, 0.3)"
                  >
                    View Portfolio
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </HoverButton>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center mb-10 md:mb-16 max-w-3xl mx-auto">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3 md:mb-4">
                Who We Are
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-foreground">
                About Algebratronics
              </h2>
              <p className="text-base md:text-lg text-muted-foreground">
               Algebratronics is a multidisciplinary engineering company . We deliver end-to-end solutions across CAD design, embedded systems, construction management, MEP, and industrial automation.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            <FadeIn direction="left" delay={0.2}>
              <div className="bg-card p-6 md:p-10 rounded-2xl shadow-md border border-border">
                <div className="flex items-center mb-4 md:mb-6 justify-center sm:justify-start">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mr-4"
                  >
                    <Target className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-bold text-card-foreground">Our Mission</h3>
                </div>
                <p className="text-muted-foreground mb-4 md:mb-6 text-sm sm:text-base text-center sm:text-left">
                  We aim to deliver high-quality engineering solutions with precision and efficiency. Our commitment
                  includes:
                </p>
                <StaggerIn direction="up" staggerDelay={0.1}>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      Providing innovative CAD and embedded systems solutions tailored to client needs
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      Bridging the gap between concept and reality through rapid prototyping
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      Building lasting partnerships through transparent communication and quality deliverables
                    </p>
                  </div>
                </StaggerIn>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.4}>
              <div className="bg-card p-6 md:p-10 rounded-2xl shadow-md border border-border">
                <div className="flex items-center mb-4 md:mb-6 justify-center sm:justify-start">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mr-4"
                  >
                    <Eye className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-bold text-card-foreground">Our Expertise</h3>
                </div>
                <p className="text-muted-foreground mb-4 md:mb-6 text-sm sm:text-base text-center sm:text-left">
                  Our multidisciplinary team covers every engineering discipline:
                </p>
                <StaggerIn direction="up" staggerDelay={0.1}>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      CAD, PCB Design & Embedded Systems
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      Prototyping & Rapid Manufacturing
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      Construction Management & MEP Engineering
                    </p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 md:mr-3 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground text-sm sm:text-base text-left">
                      Industrial Automation, SCADA & Renewable Energy
                    </p>
                  </div>
                </StaggerIn>
              </div>
            </FadeIn>
          </div>

          <ScaleIn delay={0.6}>
            <div className="mt-10 md:mt-16 text-center">
              <div className="bg-primary/5 p-6 md:p-8 rounded-2xl max-w-3xl mx-auto border border-primary/10">
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Lightbulb className="h-6 w-6 md:h-7 md:w-7 text-primary" />
                </motion.div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Our Approach</h3>
                <p className="text-muted-foreground text-sm sm:text-base md:text-lg mb-5 md:mb-6">
                  We believe that successful engineering is built on a foundation of collaboration, innovation, and
                  attention to detail. By combining traditional craftsmanship with cutting-edge technology, we deliver
                  solutions that exceed expectations.
                </p>
                <Link href="/contact">
                  <AnimatedButton
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    hoverEffect="shine"
                    iconRotate={true}
                  >
                    Partner With Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </AnimatedButton>
                </Link>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 md:py-16 bg-muted">
        <div className="container mx-auto px-4">
          <StaggerIn direction="up" staggerDelay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
              <HoverCard>
                <div className="bg-card p-6 md:p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow border border-border">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-primary/10 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Cpu className="h-7 w-7 md:h-8 md:w-8 text-primary" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-card-foreground">
                    Precision Engineering
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Our designs meet the highest standards of precision and quality, backed by thorough analysis and
                    testing.
                  </p>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-card p-6 md:p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow border border-border">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-primary/10 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <CircuitBoard className="h-7 w-7 md:h-8 md:w-8 text-primary" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-card-foreground">Expert Engineers</h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Our team of skilled engineers brings extensive experience in electronics, mechanics, and software
                    development.
                  </p>
                </div>
              </HoverCard>
              <HoverCard className="sm:col-span-2 md:col-span-1">
                <div className="bg-card p-6 md:p-8 rounded-xl text-center shadow-sm hover:shadow-md transition-shadow border border-border">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-primary/10 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Cog className="h-7 w-7 md:h-8 md:w-8 text-primary" />
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-card-foreground">
                    Innovative Solutions
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    We implement cutting-edge technologies and methods to deliver efficient and innovative results.
                  </p>
                </div>
              </HoverCard>
            </div>
          </StaggerIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 md:py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 text-center max-w-5xl mx-auto">
            <FadeIn direction="up" delay={0.1}>
              <div className="p-4 md:p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1 md:mb-2">
                  <CountUp end={50} suffix="+" />
                </div>
                <p className="text-primary-foreground/80 font-medium text-sm md:text-base">Projects Completed</p>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.2}>
              <div className="p-4 md:p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1 md:mb-2">
                  <CountUp end={2} suffix="+" />
                </div>
                <p className="text-primary-foreground/80 font-medium text-sm md:text-base">Years Experience</p>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.3}>
              <div className="p-4 md:p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1 md:mb-2">
                  <CountUp end={2} suffix="" />
                </div>
                <p className="text-primary-foreground/80 font-medium text-sm md:text-base">Expert Founders</p>
              </div>
            </FadeIn>
            <FadeIn direction="up" delay={0.4}>
              <div className="p-4 md:p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-1 md:mb-2">
                  <CountUp end={100} suffix="%" />
                </div>
                <p className="text-primary-foreground/80 font-medium text-sm md:text-base">Client Satisfaction</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-card text-card-foreground border-t border-border">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <FadeIn>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Ready to Start Your Engineering Project?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-xl sm:max-w-2xl mx-auto mb-6 md:mb-10">
              Contact us today for a free consultation and quote. Our team is ready to bring your ideas to life with
              precision and innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/contact" className="w-full sm:w-auto">
                <HoverButton
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 md:px-8 w-full sm:w-auto"
                  hoverEffect="ripple"
                >
                  Get a Free Quote
                  <ChevronRight className="ml-2 h-4 w-4" />
                </HoverButton>
              </Link>
              <Link href="/contact" className="w-full sm:w-auto">
                <AnimatedButton
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-6 md:px-8 w-full sm:w-auto"
                  hoverEffect="pulse"
                  iconAnimation={true}
                >
                  Contact Our Team
                  <ChevronRight className="ml-2 h-4 w-4" />
                </AnimatedButton>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
