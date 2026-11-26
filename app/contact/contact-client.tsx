'use client'

import Image from "next/image"
import { Mail, MapPin, Phone, Clock, ArrowRight } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { WEB3FORMS_ACCESS_KEY } from "@/lib/site-config"

export function ContactContent() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  // Spam trap: a hidden checkbox people never see. Bots that tick every box get caught.
  const [botcheck, setBotcheck] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (botcheck) {
      // Looks like a bot: pretend it worked and send nothing.
      setSubmitStatus("success")
      return
    }
    setIsSubmitting(true)
    setSubmitStatus("loading")

    try {
      // Web3Forms delivers the message to contact@algebratronics.com (the key is public by design)
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          botcheck,
          from_name: "Algebratronics website",
          subject: `New Contact Form Submission: ${formData.subject}`,
          name: formData.name,
          email: formData.email,
          replyto: formData.email,
          topic: formData.subject,
          message: formData.message,
        }),
      })
      const result = await response.json().catch(() => null)

      if (response.ok && result?.success) {
        setSubmitStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image src="/placeholder.svg?height=400&width=1920" alt="Contact us" fill className="object-cover" priority />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center bg-[rgba(74,122,74,1)]">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            We&apos;d love to hear from you! Fill out the form below or contact us directly.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            <div>
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Contact Us
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">We&apos;d Love to Hear From You</h2>
              <p className="text-muted-foreground mb-10 text-lg">
                Whether you have a question about our services, want to request a quote, or are ready to start your
                project, we&apos;re here to help.
              </p>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Our Locations</h3>
                    <p className="text-muted-foreground mb-4">
                      Apartment 3, 28 Makram Ebeid, Al Mintaqah as Sadisah, Nasr City, Cairo Governorate 4450309
                    </p>
                    <p className="text-muted-foreground">
                      7Q8P+Q8R, 10th of Ramadan City 1, Cairo Governorate 7067420
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Phone Number</h3>
                    <a href="tel:+201145960473" className="text-primary hover:underline">
                      +201145960473
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Email Address</h3>
                    <a href="mailto:contact@algebratronics.com" className="text-primary hover:underline">
                      contact@algebratronics.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary/10 p-3 rounded-full mr-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Working Hours</h3>
                    <p className="text-muted-foreground">Sunday - Thursday: 9:00 AM - 5:00 PM</p>
                    <p className="text-muted-foreground">Friday - Saturday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div id="quote-form" className="scroll-mt-24">
                <h3 className="text-2xl font-bold mb-4 text-foreground">Request a Free Quote</h3>
                <p className="text-muted-foreground mb-6">
                  Fill out this form to get a detailed, no-obligation quote for your engineering project. Our team will
                  analyze your requirements and provide a comprehensive estimate.
                </p>
                <form onSubmit={handleSubmit} className="bg-card p-10 rounded-2xl shadow-sm border border-border">
                  <h3 className="text-2xl font-bold mb-6 text-card-foreground">Send Us a Message</h3>
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                  />
                  {submitStatus === "success" && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                      Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                      There was an error sending your message. Please try again or email us directly.
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label htmlFor="subject" className="block text-sm font-medium text-muted-foreground mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                      placeholder="Project Inquiry"
                    />
                  </div>
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring bg-background text-foreground"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <Button disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3">
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-card h-[400px] rounded-2xl overflow-hidden relative border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.0847694831387!2d31.33547!3d30.0607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583fbd7b88ed03%3A0x8c6b2e7b7b7b7b7b!2sMakram%20Ebeid%2C%20Nasr%20City%2C%20Cairo%20Governorate%2C%20Egypt!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Algebratronics Location - 28 Makram Ebeid, Nasr City, Cairo"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              FAQ
            </div>
            <h3 className="text-4xl font-bold mb-6 text-foreground">Frequently Asked Questions</h3>
            <p className="text-muted-foreground text-lg">
              Find answers to common questions about our services and process.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card p-6 rounded-xl border border-border">
                  <h4 className="text-xl font-bold mb-3 text-card-foreground">{faq.question}</h4>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const faqs = [
  {
    question: "What types of projects do you handle?",
    answer:
      "We handle a wide range of engineering projects including CAD design, PCB design, embedded systems development, prototyping, and mechanical/electrical analysis. No project is too complex for our team.",
  },
  {
    question: "How do I get a quote for my project?",
    answer:
      "You can request a quote by filling out our contact form, calling our office at +201145960473, or sending us an email at contact@algebratronics.com. We&apos;ll schedule a consultation to discuss your project needs and provide a detailed estimate.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary depending on the scope and complexity. A simple PCB design might take 1-2 weeks, while a complete embedded system could take several weeks to months. During our initial consultation, we&apos;ll provide an estimated timeline for your specific project.",
  },
  {
    question: "What software do you use for CAD design?",
    answer:
      "We primarily use Fusion 360 for CAD/CAM design, which allows us to create precise 3D models, technical drawings, and manufacturing-ready designs. We can also work with other industry-standard software based on your requirements.",
  },
  {
    question: "What sets Algebratronics apart from other engineering companies?",
    answer:
      "Algebratronics stands out for our commitment to precision, transparent communication, innovative solutions, and on-time delivery. We combine expertise in both mechanical and electrical engineering to deliver comprehensive solutions that exceed expectations.",
  },
]
