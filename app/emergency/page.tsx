"use client"

import { useState } from "react"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin, Phone, AlertCircle, Heart } from "lucide-react"

export default function EmergencyPage() {
  const [activeTab, setActiveTab] = useState<"services" | "hospitals" | "guide">("services")

  const emergencyServices = [
    {
      name: "Ambulance Service",
      number: "102",
      description: "National ambulance service for emergency medical transport",
      color: "destructive",
      icon: Phone,
    },
    {
      name: "Police Emergency",
      number: "100",
      description: "Emergency police services and assistance",
      color: "primary",
      icon: Phone,
    },
    {
      name: "Nepal Red Cross",
      number: "01-4228094",
      description: "Red Cross emergency services and disaster relief",
      color: "secondary",
      icon: Heart,
    },
    {
      name: "Fire Brigade",
      number: "101",
      description: "Fire emergency and rescue services",
      color: "accent",
      icon: AlertCircle,
    },
  ]

  const hospitals = [
    {
      name: "Tribhuvan University Teaching Hospital",
      location: "Kathmandu",
      phone: "01-4412303",
      address: "Maharajgunj, Kathmandu",
      services: ["24/7 Emergency", "ICU", "Trauma Center", "Surgery"],
    },
    {
      name: "Bir Hospital",
      location: "Kathmandu",
      phone: "01-4241881",
      address: "Bishal Nagar, Kathmandu",
      services: ["24/7 Emergency", "Cardiology", "Neurology", "Orthopedics"],
    },
    {
      name: "Nepal Eye Hospital",
      location: "Kathmandu",
      phone: "01-4491110",
      address: "Kathmandu",
      services: ["Eye Emergency", "Ophthalmology", "Laser Treatment"],
    },
    {
      name: "Patan Hospital",
      location: "Lalitpur",
      phone: "01-5520706",
      address: "Lagankhel, Lalitpur",
      services: ["24/7 Emergency", "General Surgery", "Pediatrics", "Obstetrics"],
    },
    {
      name: "Kathmandu Medical College Teaching Hospital",
      location: "Dhulikhel",
      phone: "011-661606",
      address: "Dhulikhel, Kavre",
      services: ["24/7 Emergency", "Multi-specialty", "Trauma Center"],
    },
    {
      name: "Nepal Police Hospital",
      location: "Kathmandu",
      phone: "01-4212000",
      address: "Naxal, Kathmandu",
      services: ["24/7 Emergency", "General Surgery", "Cardiology"],
    },
  ]

  const firstAidGuide = [
    {
      title: "Chest Pain/Heart Attack",
      steps: [
        "Call ambulance immediately (102)",
        "Help the person sit down and rest",
        "If available and not allergic, give aspirin",
        "Keep the person calm and reassured",
        "Don't let them exert themselves",
        "Monitor vital signs until help arrives",
      ],
    },
    {
      title: "Severe Bleeding",
      steps: [
        "Call ambulance (102)",
        "Apply firm pressure with clean cloth",
        "Elevate the injured area if possible",
        "Do not remove the cloth if blood soaks through - add another",
        "Apply pressure to surrounding blood vessels if needed",
        "Once bleeding stops, apply a pressure bandage",
      ],
    },
    {
      title: "Choking",
      steps: [
        "Encourage the person to cough forcefully",
        "If object visible, try to remove it carefully",
        "Perform Heimlich maneuver (abdominal thrusts)",
        "Position fist just above navel, below ribcage",
        "Quick upward thrusts into abdomen",
        "Repeat until object dislodges or call 102",
      ],
    },
    {
      title: "Severe Allergic Reaction",
      steps: [
        "Call ambulance immediately (102)",
        "Help person lie down and elevate legs",
        "If available, use epinephrine auto-injector",
        "Keep person warm and calm",
        "Monitor breathing and consciousness",
        "Be prepared to perform CPR if needed",
      ],
    },
    {
      title: "Loss of Consciousness",
      steps: [
        "Check for responsiveness",
        "Call ambulance (102)",
        "Place in recovery position (side)",
        "Keep airways open",
        "Check pulse and breathing",
        "Don't give anything by mouth",
        "Stay with person until help arrives",
      ],
    },
    {
      title: "Fractures/Sprains",
      steps: [
        "Immobilize the injured area",
        "Apply ice wrapped in cloth (20 min intervals)",
        "Elevate the injured limb if possible",
        "If severe, call ambulance (102)",
        "Don't try to straighten the limb",
        "Support the injury with pillows or sling",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Emergency Services</h1>
            <p className="text-muted-foreground">
              Quick access to emergency services, hospitals, and first aid guides across Nepal.
            </p>
          </div>

          {/* Emergency Alert Banner */}
          <Card className="p-4 md:p-6 border-l-4 border-destructive bg-destructive/5">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-destructive mb-1">Emergency? Act Now</h2>
                <p className="text-sm text-muted-foreground mb-3">
                  In life-threatening situations, always call 102 for ambulance immediately.
                </p>
                <a href="tel:102">
                  <Button className="bg-destructive hover:bg-destructive/90 text-white">Call 102 Now</Button>
                </a>
              </div>
            </div>
          </Card>

          {/* Quick Access Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {emergencyServices.map((service) => (
              <a key={service.number} href={`tel:${service.number}`} className="block">
                <Card className="p-4 text-center hover:shadow-lg transition cursor-pointer bg-card border-border">
                  <div
                    className={`w-12 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center ${
                      service.color === "destructive"
                        ? "bg-destructive/10"
                        : service.color === "primary"
                          ? "bg-primary/10"
                          : service.color === "secondary"
                            ? "bg-secondary/10"
                            : "bg-accent/10"
                    }`}
                  >
                    {service.color === "destructive" && <Phone className="w-6 h-6 text-destructive" />}
                    {service.color === "primary" && <Phone className="w-6 h-6 text-primary" />}
                    {service.color === "secondary" && <Heart className="w-6 h-6 text-secondary" />}
                    {service.color === "accent" && <AlertCircle className="w-6 h-6 text-accent-foreground" />}
                  </div>
                  <p className="text-2xl font-bold text-foreground mb-1">{service.number}</p>
                  <p className="text-xs text-muted-foreground">{service.name}</p>
                </Card>
              </a>
            ))}
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 border-b border-border">
            {["services", "hospitals", "guide"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-3 font-medium border-b-2 transition ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === "services"
                  ? "Emergency Services"
                  : tab === "hospitals"
                    ? "Hospitals & Clinics"
                    : "First Aid Guide"}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === "services" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {emergencyServices.map((service) => (
                <Card key={service.number} className="p-6 bg-card border-border">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{service.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                    </div>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg mb-4">
                    <p className="text-xs text-muted-foreground mb-1">Emergency Number</p>
                    <p className="text-3xl font-bold text-primary">{service.number}</p>
                  </div>

                  <div className="flex gap-2">
                    <a href={`tel:${service.number}`} className="flex-1">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </Button>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "hospitals" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hospitals.map((hospital) => (
                  <Card key={hospital.name} className="p-6 bg-card border-border hover:shadow-lg transition">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{hospital.name}</h3>
                        <p className="text-sm text-secondary mt-1">{hospital.location}</p>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{hospital.address}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <a href={`tel:${hospital.phone}`} className="text-primary hover:underline font-medium">
                            {hospital.phone}
                          </a>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-border">
                        <p className="text-xs font-semibold text-muted-foreground mb-2">Services</p>
                        <div className="flex flex-wrap gap-1">
                          {hospital.services.map((service, idx) => (
                            <span
                              key={idx}
                              className="bg-primary/10 text-primary text-xs px-2 py-1 rounded font-medium"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>

                      <a href={`tel:${hospital.phone}`} className="block pt-2">
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                          Call Hospital
                        </Button>
                      </a>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "guide" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {firstAidGuide.map((guide) => (
                <Card key={guide.title} className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    {guide.title}
                  </h3>

                  <div className="space-y-3">
                    {guide.steps.map((step, idx) => (
                      <div key={idx} className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </div>
                        <p className="text-sm text-muted-foreground pt-0.5">{step}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <a href="tel:102">
                      <Button size="sm" variant="outline" className="w-full bg-transparent">
                        Call Ambulance (102)
                      </Button>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Important Info Box */}
          <Card className="p-6 md:p-8 bg-secondary/5 border-secondary/20">
            <h3 className="font-semibold text-secondary mb-4">Important Information</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-foreground mb-1">24/7 Availability</p>
                  <p>All listed emergency services and most hospitals operate 24 hours a day, 7 days a week.</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Coverage Areas</p>
                  <p>
                    These services primarily cover Kathmandu Valley. Remote areas may have different response times.
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-foreground mb-1">When to Call</p>
                  <p>
                    Call 102 for life-threatening emergencies including chest pain, severe bleeding, unconsciousness, or
                    acute injuries.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Note</p>
                  <p>
                    This information is for reference only. Always consult with medical professionals for health
                    concerns.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
