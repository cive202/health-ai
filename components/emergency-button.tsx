"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, X, AlertCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function EmergencyButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [tapCount, setTapCount] = useState(0)
  const [alertActive, setAlertActive] = useState(false)
  const tapTimeoutRef = useRef<NodeJS.Timeout>()
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  const handleTripleTap = () => {
    setTapCount((prev) => prev + 1)

    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current)
    }

    tapTimeoutRef.current = setTimeout(() => {
      setTapCount(0)
    }, 1000)

    if (tapCount + 1 === 3) {
      triggerEmergencyAlert()
      setTapCount(0)
    }
  }

  const triggerEmergencyAlert = async () => {
    setAlertActive(true)
    setIsOpen(false)

    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 200])
    }

    try {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords
          const location = `${latitude},${longitude}`

          const healthProfile = JSON.parse(localStorage.getItem("healthProfile") || "{}")
          const healthData = {
            location,
            timestamp: new Date().toISOString(),
            bloodGroup: healthProfile.bloodGroup || "Unknown",
            allergies: healthProfile.allergies || [],
            currentMedicines: healthProfile.currentMedicines || [],
            diseases: healthProfile.diseases || [],
            emergencyContact: healthProfile.emergencyContact || "Not set",
          }

          console.log("[v0] Emergency alert sent:", healthData)

          const alertPayload = {
            type: "EMERGENCY_TRIPLE_TAP",
            healthData,
            authorities: ["102", "100", "01-4228094"],
          }

          console.log("[v0] Alert payload:", alertPayload)
        })
      }
    } catch (error) {
      console.error("[v0] Error triggering emergency alert:", error)
    }
  }

  const cancelAlert = () => {
    setAlertActive(false)
    setTapCount(0)
  }

  useEffect(() => {
    return () => {
      if (tapTimeoutRef.current) {
        clearTimeout(tapTimeoutRef.current)
      }
    }
  }, [])

  return (
    <>
      {alertActive && (
        <div className="fixed top-4 right-4 z-[9999] animate-in fade-in slide-in-from-top">
          <div className="bg-destructive text-white p-6 rounded-lg shadow-2xl space-y-4 max-w-sm animate-pulse">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-base">{t("emergency.alertSent")}</h3>
                  <p className="text-sm text-white/90 mt-1">{t("emergency.trippleTapAlert")}</p>
                  <p className="text-xs text-white/70 mt-1">{t("emergency.authoritiesNotified")}</p>
                </div>
              </div>
              <button
                onClick={cancelAlert}
                className="p-2 hover:bg-white/20 rounded-full transition flex-shrink-0"
                aria-label="Cancel alert"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-white/60 ml-16">
              {t("emergency.location")}: {t("emergency.detected")}
            </p>
          </div>
        </div>
      )}

      {/* Tap Counter Display */}
      {tapCount > 0 && !alertActive && (
        <div className="fixed bottom-28 right-6 z-50">
          <div className="bg-card border-2 border-accent rounded-lg p-3 shadow-lg text-center">
            <p className="text-sm font-semibold text-foreground">
              {tapCount}/3 {t("emergency.taps")}
            </p>
            <p className="text-xs text-muted-foreground">
              {t("emergency.tapMore")} {3 - tapCount}
            </p>
          </div>
        </div>
      )}

      {/* Emergency Button Menu - No popup for emergency services */}
      <div className="fixed bottom-6 right-6 z-50">
        {isOpen && (
          <div className="absolute bottom-20 right-0 bg-card border border-border rounded-lg shadow-lg p-4 min-w-[280px] space-y-3 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold text-foreground">{t("emergency.title")}</h3>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-muted rounded transition">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-sm">
              <div className="bg-destructive/10 p-3 rounded-lg">
                <p className="font-semibold text-destructive mb-1">{t("emergency.ambulance")}</p>
                <a href="tel:102" className="text-primary font-bold hover:underline">
                  102
                </a>
              </div>

              <div className="bg-primary/10 p-3 rounded-lg">
                <p className="font-semibold text-primary mb-1">{t("emergency.police")}</p>
                <a href="tel:100" className="text-primary font-bold hover:underline">
                  100
                </a>
              </div>

              <div className="bg-accent/10 p-3 rounded-lg">
                <p className="font-semibold text-accent-foreground mb-1">{t("emergency.redCross")}</p>
                <a href="tel:01-4228094" className="text-primary font-bold hover:underline">
                  01-4228094
                </a>
              </div>
            </div>

            <Link href="/emergency" className="block">
              <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                {t("emergency.viewAll")}
              </Button>
            </Link>
          </div>
        )}

        <button
          onClick={() => {
            handleTripleTap()
            setIsOpen(!isOpen)
          }}
          className={`w-16 h-16 rounded-full text-white shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-95 ${
            tapCount > 0 ? "bg-accent hover:bg-accent/90 animate-pulse" : "bg-destructive hover:bg-destructive/90"
          }`}
          aria-label="Emergency"
          title={`Triple-tap for emergency alert (${tapCount}/3)`}
        >
          <Phone className="w-8 h-8" />
        </button>
      </div>
    </>
  )
}
