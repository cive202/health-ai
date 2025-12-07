"use client"

import { useState } from "react"
import Header from "@/components/header"
import EmergencyButton from "@/components/emergency-button"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Volume2, ChevronRight, AlertTriangle, Clock, CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

interface FirstAidGuide {
  id: string
  title: string
  description: string
  severity: "critical" | "high" | "moderate"
  estimatedTime: string
  steps: {
    number: number
    title: string
    description: string
    details: string[]
  }[]
  whenToCall911: string[]
  warnings: string[]
}

const FIRST_AID_GUIDES: FirstAidGuide[] = [
  {
    id: "cpr",
    title: "Cardiopulmonary Resuscitation (CPR)",
    description: "Emergency procedure to restore heart function and breathing",
    severity: "critical",
    estimatedTime: "Ongoing until help arrives",
    steps: [
      {
        number: 1,
        title: "Check Responsiveness & Call for Help",
        description: "Assess if the person is conscious and call emergency services",
        details: [
          "Tap the person's shoulder and shout 'Are you okay?'",
          "Call 102 (ambulance) immediately or ask someone to call",
          "Ask for an AED (Automated External Defibrillator) if available",
          "Place the person on a hard surface",
        ],
      },
      {
        number: 2,
        title: "Open the Airway",
        description: "Position the head to allow air passage",
        details: [
          "Tilt the head back slightly by placing one hand on the forehead",
          "Lift the chin with two fingers of the other hand",
          "Look inside the mouth for any obstructions",
          "Remove any visible objects (food, dentures, etc.)",
        ],
      },
      {
        number: 3,
        title: "Perform Chest Compressions",
        description: "Push hard and fast on the chest",
        details: [
          "Place the heel of one hand on the center of the chest",
          "Place your other hand on top and interlock fingers",
          "Push hard at least 2 inches deep at a rate of 100-120 compressions per minute",
          "Allow the chest to recoil between compressions",
        ],
      },
      {
        number: 4,
        title: "Give Rescue Breaths",
        description: "Provide oxygen to the lungs",
        details: [
          "After 30 chest compressions, give 2 rescue breaths",
          "Pinch the nose closed and cover the mouth with yours",
          "Blow steadily for 1 second, watching for chest rise",
          "Repeat the cycle of 30 compressions to 2 breaths",
        ],
      },
    ],
    whenToCall911: ["Person is unresponsive", "No pulse detected", "Not breathing normally", "Blue lips or face"],
    warnings: [
      "Continue CPR until emergency help arrives",
      "Only stop if person starts breathing or shows signs of life",
      "Do not delay CPR to wait for an AED",
    ],
  },
  {
    id: "choking",
    title: "Choking",
    description: "Clear airway obstruction using Heimlich maneuver",
    severity: "critical",
    estimatedTime: "Seconds to minutes",
    steps: [
      {
        number: 1,
        title: "Recognize Severe Choking",
        description: "Identify if person cannot cough, speak, or breathe",
        details: [
          "Ask 'Are you choking?' - if they can't respond, they are severely choking",
          "Look for inability to speak, cry, or cough",
          "Listen for weak or no cough sound",
          "Watch for difficulty breathing or wheezing",
        ],
      },
      {
        number: 2,
        title: "Perform Heimlich Maneuver",
        description: "Use abdominal thrusts to dislodge the object",
        details: [
          "Stand behind the person and wrap your arms around their waist",
          "Make a fist just above the navel and below the ribcage",
          "Grasp your fist with your other hand",
          "Press inward and upward with quick, forceful movements",
        ],
      },
      {
        number: 3,
        title: "Repeat Until Object Expels",
        description: "Continue maneuver until obstruction is cleared",
        details: [
          "Repeat the Heimlich maneuver every few seconds",
          "Check the person's mouth after each thrust",
          "If object is visible, try to remove it with fingers",
          "Continue until person can breathe or becomes unresponsive",
        ],
      },
    ],
    whenToCall911: [
      "Object doesn't dislodge after several attempts",
      "Person becomes unresponsive",
      "You're unsure if you can perform Heimlich",
    ],
    warnings: [
      "Do not perform CPR on a choking person until airway is clear",
      "Be prepared for the person to vomit after object is expelled",
      "Do not use abdominal thrusts on infants (under 1 year)",
    ],
  },
  {
    id: "severe-bleeding",
    title: "Severe Bleeding",
    description: "Control life-threatening blood loss from wounds",
    severity: "critical",
    estimatedTime: "Immediate action needed",
    steps: [
      {
        number: 1,
        title: "Protect Yourself",
        description: "Use universal precautions to prevent infection",
        details: [
          "Wear gloves if available",
          "Wash hands immediately after treatment",
          "Avoid direct contact with blood",
          "Use clean materials for bandaging",
        ],
      },
      {
        number: 2,
        title: "Apply Direct Pressure",
        description: "Stop bleeding with firm, continuous pressure",
        details: [
          "Apply clean cloth or gauze to the wound",
          "Press firmly with your hand on top of the cloth",
          "Maintain pressure for at least 10 minutes",
          "Do not remove the cloth to check bleeding",
        ],
      },
      {
        number: 3,
        title: "Apply Tourniquet if Needed",
        description: "Use tourniquet for life-threatening limb bleeding",
        details: [
          "Apply tourniquet 2-3 inches above the wound",
          "Tighten until bleeding completely stops",
          "Write the time of application on the tourniquet",
          "Do not remove tourniquet once applied",
        ],
      },
      {
        number: 4,
        title: "Keep Wound Elevated",
        description: "Reduce blood flow to the injured area",
        details: [
          "Raise the bleeding limb above the level of the heart",
          "Keep the person lying down",
          "Do not move the injured area",
          "Maintain pressure until help arrives",
        ],
      },
    ],
    whenToCall911: [
      "Blood flowing quickly from wound",
      "Bleeding doesn't stop after 10 minutes of pressure",
      "Wound is on face, head, or body cavity",
      "Object is embedded in the wound",
    ],
    warnings: [
      "Never remove embedded objects",
      "Tourniquet must be applied correctly or tissue damage occurs",
      "Do not apply tourniquet directly on skin",
    ],
  },
  {
    id: "heart-attack",
    title: "Heart Attack",
    description: "Recognize and respond to cardiac emergency",
    severity: "critical",
    estimatedTime: "Call 102 immediately",
    steps: [
      {
        number: 1,
        title: "Recognize Symptoms",
        description: "Identify signs of heart attack",
        details: [
          "Chest pain or discomfort lasting more than a few minutes",
          "Pressure, squeezing, or tightness in the chest",
          "Pain radiating to arm, neck, jaw, or back",
          "Shortness of breath, nausea, or cold sweats",
        ],
      },
      {
        number: 2,
        title: "Call Emergency Services",
        description: "Get medical help immediately",
        details: [
          "Call 102 immediately",
          "Tell them you suspect a heart attack",
          "Ask for an ambulance",
          "Follow the dispatcher's instructions",
        ],
      },
      {
        number: 3,
        title: "Administer Aspirin",
        description: "Give aspirin if available and not allergic",
        details: [
          "Give one standard aspirin tablet (325mg) if available",
          "Do not give if person is allergic to aspirin",
          "Ask the person to chew it slowly",
          "Use only if person is conscious",
        ],
      },
      {
        number: 4,
        title: "Position the Person",
        description: "Reduce strain on the heart",
        details: [
          "Have them sit down and rest",
          "Loosen tight clothing",
          "If unresponsive and not breathing, start CPR",
          "Monitor vital signs until help arrives",
        ],
      },
    ],
    whenToCall911: [
      "Chest pain lasting more than a few minutes",
      "Sudden shortness of breath",
      "Pain radiating to other parts of body",
      "Loss of consciousness",
    ],
    warnings: [
      "Do not delay calling 102 - minutes matter",
      "Do not drive yourself to the hospital",
      "Women may have atypical symptoms (jaw pain, nausea)",
    ],
  },
  {
    id: "burns",
    title: "Burns",
    description: "Treat thermal injuries properly",
    severity: "high",
    estimatedTime: "Varies by burn severity",
    steps: [
      {
        number: 1,
        title: "Stop the Burning",
        description: "Remove from heat source immediately",
        details: [
          "Move person away from heat source",
          "Remove any burning clothing (if not stuck to skin)",
          "Do not remove clothing stuck to the burn",
          "If on fire, have person roll on ground to extinguish",
        ],
      },
      {
        number: 2,
        title: "Cool the Burn",
        description: "Reduce pain and damage with cool water",
        details: [
          "Run cool (not cold) water over the burn for 10-15 minutes",
          "Do not use ice directly on the skin",
          "If no water available, use cool damp cloths",
          "Do not apply ice or very cold water",
        ],
      },
      {
        number: 3,
        title: "Cover the Burn",
        description: "Protect the burn with sterile dressing",
        details: [
          "Use clean, dry cloth or sterile bandage",
          "Do not apply ice or very cold objects",
          "Do not apply ointments or butter",
          "Elevate the burned area above the heart if possible",
        ],
      },
      {
        number: 4,
        title: "Manage Pain",
        description: "Reduce pain with safe measures",
        details: [
          "Give over-the-counter pain reliever if conscious",
          "Keep person warm to prevent shock",
          "Do not give aspirin to children",
          "Monitor for signs of shock",
        ],
      },
    ],
    whenToCall911: [
      "Burn covers more than 3% of body",
      "Burn is on face, hands, feet, genitals, or joints",
      "Burn is deep or charred",
      "Person is having difficulty breathing",
    ],
    warnings: [
      "Never apply ice directly to burn",
      "Never apply ointments, butter, or oil to burns",
      "Do not remove stuck clothing",
    ],
  },
  {
    id: "fractures",
    title: "Bone Fractures",
    description: "Immobilize and stabilize broken bones",
    severity: "high",
    estimatedTime: "Immediate immobilization needed",
    steps: [
      {
        number: 1,
        title: "Stop Movement",
        description: "Prevent further injury by immobilizing",
        details: [
          "Do not move the injured limb",
          "Ask person to remain still",
          "Support the injured area with hands or pillows",
          "Apply ice if available (wrapped in cloth)",
        ],
      },
      {
        number: 2,
        title: "Create a Sling or Splint",
        description: "Stabilize the fractured bone",
        details: [
          "Use sling for arm injuries",
          "Splint leg with pillow or newspaper",
          "Keep the limb immobilized and elevated",
          "Remove any rings or bracelets that might cut circulation",
        ],
      },
      {
        number: 3,
        title: "Apply Ice",
        description: "Reduce swelling with cold",
        details: [
          "Wrap ice in cloth (do not apply directly)",
          "Apply for 15-20 minutes at a time",
          "Remove for 20 minutes, then reapply",
          "Elevate the injured limb above heart level",
        ],
      },
    ],
    whenToCall911: [
      "Bone is protruding through skin",
      "Limb is at an unusual angle",
      "Severe pain or inability to move",
      "Fracture involves spine or head",
    ],
    warnings: ["Do not try to straighten the bone", "Do not massage the area", "Do not move the injured limb"],
  },
]

export default function FirstAidPage() {
  const [selectedGuide, setSelectedGuide] = useState<FirstAidGuide | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  const handleSpeak = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language === "ne" ? "ne-NP" : "en-US"
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
      case "high":
        return "bg-orange-50 border-orange-200 dark:bg-orange-950 dark:border-orange-800"
      default:
        return "bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800"
    }
  }

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
    }
  }

  if (selectedGuide) {
    const step = selectedGuide.steps[currentStep]

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
        <Header />

        <main className="w-full">
          <section className="px-4 py-8 md:py-12 md:px-8">
            <div className="max-w-4xl mx-auto">
              {/* Back Button */}
              <button
                onClick={() => {
                  setSelectedGuide(null)
                  setCurrentStep(0)
                }}
                className="mb-6 text-primary hover:text-primary/80 font-medium flex items-center gap-2"
              >
                ← Back to Guides
              </button>

              {/* Guide Header */}
              <div className={`p-6 rounded-lg border mb-6 ${getSeverityColor(selectedGuide.severity)}`}>
                <div className="flex items-start justify-between mb-4">
                  <h1 className="text-3xl font-bold text-foreground">{selectedGuide.title}</h1>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${getSeverityBadgeColor(selectedGuide.severity)}`}
                  >
                    {selectedGuide.severity.toUpperCase()}
                  </span>
                </div>
                <p className="text-foreground mb-4">{selectedGuide.description}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{selectedGuide.estimatedTime}</span>
                  </div>
                  <div className="text-sm text-foreground">
                    Step {currentStep + 1} of {selectedGuide.steps.length}
                  </div>
                </div>
              </div>

              {/* Step Progress Bar */}
              <div className="mb-6 flex gap-2">
                {selectedGuide.steps.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-2 flex-1 rounded-full ${idx <= currentStep ? "bg-primary" : "bg-muted"}`}
                  />
                ))}
              </div>

              {/* Current Step */}
              <Card className="p-8 bg-card border-border mb-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-foreground">
                      Step {step.number}: {step.title}
                    </h2>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleSpeak(step.description + ". " + step.details.join(". "))}
                      className="bg-transparent"
                    >
                      <Volume2 className={`w-4 h-4 ${isSpeaking ? "text-primary" : ""}`} />
                    </Button>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6">{step.description}</p>

                  {/* Step Details */}
                  <div className="space-y-3">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex gap-3 items-start">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                        <p className="text-foreground">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Navigation */}
                <div className="flex gap-4 justify-between pt-6 border-t border-border">
                  <Button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    variant="outline"
                    className="bg-transparent"
                  >
                    Previous Step
                  </Button>
                  <Button
                    onClick={() => setCurrentStep(Math.min(selectedGuide.steps.length - 1, currentStep + 1))}
                    disabled={currentStep === selectedGuide.steps.length - 1}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Next Step <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>

              {/* Warnings */}
              {selectedGuide.warnings.length > 0 && (
                <Card className="p-4 bg-accent/5 border-accent/20 mb-6 flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Important Warnings</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {selectedGuide.warnings.map((warning, idx) => (
                        <li key={idx}>• {warning}</li>
                      ))}
                    </ul>
                  </div>
                </Card>
              )}

              {/* When to Call 102 */}
              <Card className="p-4 bg-destructive/5 border-destructive/20">
                <h3 className="font-semibold text-destructive mb-3">When to Call 102 (Ambulance)</h3>
                <ul className="text-sm text-foreground space-y-2">
                  {selectedGuide.whenToCall911.map((reason, idx) => (
                    <li key={idx} className="flex gap-2">
                      <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </section>
        </main>

        <EmergencyButton />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="w-full">
        <section className="px-4 py-8 md:py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t("firstAid.title")}</h1>
              <p className="text-muted-foreground">{t("firstAid.chooseType")}</p>
            </div>

            {/* Alert Box */}
            <Card className="p-4 mb-6 bg-accent/5 border-accent/20 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-semibold mb-1">Emergency Guidance</p>
                <p className="text-muted-foreground">
                  These guides are for informational purposes. Always call 102 for serious emergencies. Professional
                  medical assistance should always be sought.
                </p>
              </div>
            </Card>

            {/* Guide Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FIRST_AID_GUIDES.map((guide) => (
                <Card
                  key={guide.id}
                  className={`p-6 cursor-pointer transition-all hover:shadow-lg border ${getSeverityColor(guide.severity)}`}
                  onClick={() => setSelectedGuide(guide)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-foreground">{guide.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getSeverityBadgeColor(guide.severity)}`}>
                      {guide.severity.charAt(0).toUpperCase() + guide.severity.slice(1)}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">{guide.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {guide.estimatedTime}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary/80 p-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedGuide(guide)
                      }}
                    >
                      View Guide <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quick Reference */}
            <Card className="mt-8 p-6 bg-primary/5 border-primary/20">
              <h3 className="text-lg font-bold text-foreground mb-4">Quick Reference Numbers</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Ambulance</p>
                  <p className="text-2xl font-bold text-destructive">102</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Police</p>
                  <p className="text-2xl font-bold text-primary">100</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-sm text-muted-foreground mb-1">Red Cross</p>
                  <p className="text-2xl font-bold text-secondary">01-4228094</p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <EmergencyButton />
    </div>
  )
}
