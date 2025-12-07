"use client"

import { useState } from "react"
import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, Mail, Phone, MessageCircle, HelpCircle } from "lucide-react"

export default function SupportPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const faqs = [
    {
      question: "How does the medicine scanner work?",
      answer:
        "The medicine scanner uses AI image recognition to identify medicines from photos. Simply capture a clear image of the medicine packaging or tablet. The system analyzes the image and provides information about dosage, uses, side effects, and warnings.",
    },
    {
      question: "Is the health check information accurate?",
      answer:
        "The health check provides general analysis based on vital signs. However, it should NOT replace professional medical advice. Always consult with a healthcare provider for accurate diagnosis and treatment. The AI helps flag potential concerns for further evaluation.",
    },
    {
      question: "What should I do in a real emergency?",
      answer:
        "Always call 102 immediately for emergency ambulance services. Do not rely solely on this app for emergency response. Provide your location clearly to the ambulance dispatcher. If possible, have someone stay with you until help arrives.",
    },
    {
      question: "Can I save my health records?",
      answer:
        "Currently, health data from your checks is displayed but not saved. In future updates, we will provide secure storage for health records with encryption and privacy protection. Always maintain a personal health record copy.",
    },
    {
      question: "How often should I do health checks?",
      answer:
        "It depends on your health condition. Generally, healthy individuals can check monthly. Those with chronic conditions should monitor as prescribed by their doctor. Always follow your doctor's recommendations for monitoring frequency.",
    },
    {
      question: "Are my health records private?",
      answer:
        "Your privacy is important to us. MediAI complies with health data protection standards. We do not share your data without consent. All data is handled securely and confidentially.",
    },
    {
      question: "What do I do if I can't reach ambulance (102)?",
      answer:
        "If unable to reach 102, try calling Nepal Police (100) for assistance in locating ambulance services. You can also call Nepal Red Cross at 01-4228094. For Kathmandu Valley, contact nearby hospitals directly for emergency admission.",
    },
    {
      question: "Is MediAI available in rural areas?",
      answer:
        "MediAI can be used anywhere with internet connectivity. The app works across all of Nepal. However, emergency services availability may vary in remote areas. Contact local hospitals or health posts for services in your area.",
    },
    {
      question: "How do I report a bug or suggest a feature?",
      answer:
        "You can report bugs or suggest features through the Contact Support section. We value your feedback and actively work to improve the app. Your suggestions help us serve you better.",
    },
    {
      question: "Is there a cost to use MediAI?",
      answer:
        "MediAI is free to use for all essential features. We aim to make healthcare information accessible to everyone in Nepal. Some premium features may be available in the future.",
    },
  ]

  const supportChannels = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your queries and we'll respond within 24 hours",
      contact: "support@mediai.np",
      action: "support@mediai.np",
      type: "mailto",
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call our support team during business hours (9 AM - 6 PM)",
      contact: "+977-1-4123456",
      action: "+977-1-4123456",
      type: "tel",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team in real-time (available 9 AM - 9 PM)",
      contact: "Chat is loading...",
      action: "#",
      type: "link",
    },
  ]

  const guides = [
    {
      title: "Getting Started",
      description: "Learn how to navigate MediAI and use basic features",
      topics: ["Creating an account", "Home page overview", "Navigation menu", "Settings and preferences"],
    },
    {
      title: "Medicine Scanner Guide",
      description: "Master the medicine identification feature",
      topics: [
        "Taking clear photos",
        "Understanding results",
        "Identifying side effects",
        "Finding medicine interactions",
      ],
    },
    {
      title: "Health Monitoring",
      description: "Learn to track and understand your health vitals",
      topics: ["Measuring vital signs", "Interpreting results", "Trend tracking", "When to see a doctor"],
    },
    {
      title: "Emergency Procedures",
      description: "Know how to respond to health emergencies",
      topics: ["When to call 102", "First aid basics", "Emergency contacts", "Hospital locations"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="space-y-12">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Help & Support</h1>
            <p className="text-muted-foreground">Find answers to common questions and get support with MediAI.</p>
          </div>

          {/* Support Channels */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportChannels.map((channel) => {
              const Icon = channel.icon
              return (
                <Card key={channel.title} className="p-6 bg-card border-border hover:shadow-lg transition">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{channel.title}</h3>
                      <p className="text-sm text-muted-foreground">{channel.description}</p>
                    </div>

                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Contact</p>
                      <p className="font-mono text-sm font-semibold text-primary">{channel.contact}</p>
                    </div>

                    {channel.type === "mailto" && (
                      <a href={`mailto:${channel.action}`}>
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                          Send Email
                        </Button>
                      </a>
                    )}
                    {channel.type === "tel" && (
                      <a href={`tel:${channel.action}`}>
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                          Call Now
                        </Button>
                      </a>
                    )}
                    {channel.type === "link" && (
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90" disabled>
                        Coming Soon
                      </Button>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Guides Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <div className="w-1 h-8 bg-secondary rounded" />
              User Guides
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guides.map((guide) => (
                <Card key={guide.title} className="p-6 bg-card border-border hover:shadow-lg transition cursor-pointer">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-foreground">{guide.title}</h3>
                    <p className="text-sm text-muted-foreground">{guide.description}</p>

                    <div className="pt-3 border-t border-border">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">Topics covered:</p>
                      <div className="space-y-1">
                        {guide.topics.map((topic, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {topic}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button size="sm" variant="outline" className="w-full bg-transparent mt-2">
                      Read Guide
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-primary" />
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <Card key={idx} className="p-6 bg-card border-border overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                    className="w-full flex items-start justify-between gap-4 hover:text-primary transition"
                  >
                    <h3 className="text-left font-semibold text-foreground text-balance">{faq.question}</h3>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 text-primary transition-transform ${
                        expandedFaq === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedFaq === idx && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Emergency Info */}
            <Card className="p-6 md:p-8 bg-destructive/5 border-destructive/20 rounded-lg">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-destructive">Emergency Numbers</h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="text-foreground font-medium">Ambulance</span>
                    <a href="tel:102" className="text-primary font-bold hover:underline text-lg">
                      102
                    </a>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="text-foreground font-medium">Police</span>
                    <a href="tel:100" className="text-primary font-bold hover:underline text-lg">
                      100
                    </a>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                    <span className="text-foreground font-medium">Nepal Red Cross</span>
                    <a href="tel:01-4228094" className="text-primary font-bold hover:underline text-lg">
                      01-4228094
                    </a>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground italic">
                  Always call 102 immediately in life-threatening emergencies.
                </p>
              </div>
            </Card>

            {/* Resources */}
            <Card className="p-6 md:p-8 bg-secondary/5 border-secondary/20">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-secondary">Helpful Resources</h3>

                <div className="space-y-3">
                  <div className="p-3 bg-background rounded-lg space-y-1">
                    <p className="text-sm font-semibold text-foreground">Health Tips</p>
                    <p className="text-xs text-muted-foreground">Learn daily health and wellness tips</p>
                  </div>
                  <div className="p-3 bg-background rounded-lg space-y-1">
                    <p className="text-sm font-semibold text-foreground">Medicine Information</p>
                    <p className="text-xs text-muted-foreground">Database of common medications in Nepal</p>
                  </div>
                  <div className="p-3 bg-background rounded-lg space-y-1">
                    <p className="text-sm font-semibold text-foreground">Hospital Directory</p>
                    <p className="text-xs text-muted-foreground">Find hospitals and clinics near you</p>
                  </div>
                </div>

                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  Explore Resources
                </Button>
              </div>
            </Card>
          </div>

          {/* Disclaimer */}
          <Card className="p-6 md:p-8 bg-muted/50 border-border">
            <h3 className="font-semibold text-foreground mb-3">Important Disclaimer</h3>
            <div className="text-sm text-muted-foreground space-y-3">
              <p>
                MediAI is a health information and emergency reference tool. It is NOT a substitute for professional
                medical advice, diagnosis, or treatment. Always consult with qualified healthcare providers for medical
                concerns.
              </p>
              <p>
                In emergency situations, always call 102 for ambulance services immediately. Do not delay emergency
                response to use this app.
              </p>
              <p>
                The information provided by this app is for educational purposes only. Individual health conditions vary
                greatly and require personalized medical evaluation.
              </p>
              <p>
                MediAI accepts no liability for any health outcomes related to use of this application. Your health and
                safety are the responsibility of you and your healthcare providers.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
