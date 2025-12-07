"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle, AlertTriangle, Pill, Smartphone } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import { useDevices } from "@/lib/device-context"

interface HealthMetric {
  value: number
  unit: string
  status: "normal" | "warning" | "critical"
}

export default function HealthCheckPage() {
  const [step, setStep] = useState<"input" | "results">("input")
  const [metrics, setMetrics] = useState({
    bloodPressure: "120/80",
    heartRate: "72",
    bloodSugar: "100",
    temperature: "37",
    weight: "70",
    symptoms: [] as string[],
  })
  const [results, setResults] = useState<any>(null)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)
  const { devices } = useDevices()

  const commonSymptoms = [
    "Chest pain",
    "Shortness of breath",
    "Dizziness",
    "Headache",
    "Fever",
    "Cough",
    "Sore throat",
    "Nausea",
    "Fatigue",
    "Body aches",
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setMetrics((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const toggleSymptom = (symptom: string) => {
    setMetrics((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }))
  }

  const analyzeHealth = async () => {
    const bpSys = Number.parseInt(metrics.bloodPressure.split("/")[0])
    const bpDia = Number.parseInt(metrics.bloodPressure.split("/")[1])
    const hr = Number.parseInt(metrics.heartRate)
    const bs = Number.parseInt(metrics.bloodSugar)
    const temp = Number.parseFloat(metrics.temperature)

    const flags = []
    const warnings = []
    const medicineAlerts = [] // Added medicine alerts
    const deviceAlerts = [] // Added device-based alerts

    devices.forEach((device) => {
      if (device.isConnected) {
        if (hr < 60 || hr > 100) {
          deviceAlerts.push({
            device: device.displayName,
            alert: "Irregular heart rate detected",
            value: `${hr} bpm`,
          })
        }
        if (bpSys >= 140 || bpDia >= 90) {
          deviceAlerts.push({
            device: device.displayName,
            alert: "High blood pressure detected",
            value: `${metrics.bloodPressure} mmHg`,
          })
        }
      }
    })

    // Blood Pressure Analysis
    if (bpSys >= 140 || bpDia >= 90) {
      flags.push({
        metric: "Blood Pressure",
        value: metrics.bloodPressure,
        status: "critical",
        message: "High blood pressure detected. Seek medical attention.",
      })
    } else if (bpSys >= 130 || bpDia >= 85) {
      warnings.push({
        metric: "Blood Pressure",
        value: metrics.bloodPressure,
        status: "warning",
        message: "Elevated blood pressure. Monitor regularly.",
      })
    }

    // Heart Rate Analysis
    if (hr < 60 || hr > 100) {
      warnings.push({
        metric: "Heart Rate",
        value: `${hr} bpm`,
        status: "warning",
        message: "Unusual heart rate detected. Take it easy.",
      })
    }

    // Blood Sugar Analysis
    if (bs >= 200 || bs <= 70) {
      flags.push({
        metric: "Blood Sugar",
        value: `${bs} mg/dL`,
        status: "critical",
        message: "Blood sugar levels are concerning. Seek immediate medical advice.",
      })
      medicineAlerts.push({
        medicine: "Check insulin/diabetes medications",
        urgency: "high",
        message: "Blood sugar levels abnormal. Review your current medications.",
      })
    } else if (bs >= 126 || bs <= 100) {
      warnings.push({
        metric: "Blood Sugar",
        value: `${bs} mg/dL`,
        status: "warning",
        message: "Blood sugar slightly elevated or low. Monitor closely.",
      })
    }

    // Temperature Analysis
    if (temp >= 39 || temp <= 35) {
      flags.push({
        metric: "Temperature",
        value: `${temp}°C`,
        status: "critical",
        message: "Abnormal temperature detected. Seek medical care.",
      })
    } else if (temp >= 38 || temp <= 36) {
      warnings.push({
        metric: "Temperature",
        value: `${temp}°C`,
        status: "warning",
        message: "Slight fever or low temperature. Rest and monitor.",
      })
    }

    setResults({
      flags,
      warnings,
      symptoms: metrics.symptoms,
      medicineAlerts, // Include medicine alerts in results
      deviceAlerts, // Include device alerts in results
      overallStatus: flags.length > 0 ? "critical" : warnings.length > 0 ? "warning" : "normal",
      recommendation:
        flags.length > 0
          ? "You have critical health concerns. Please seek immediate medical attention or call 102 for ambulance services."
          : warnings.length > 0
            ? "You have some health concerns that need monitoring. Consider consulting a doctor."
            : "Your health metrics appear normal. Keep monitoring regularly.",
    })

    setStep("results")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">{t("healthCheck.title")}</h1>
            <p className="text-muted-foreground">{t("healthCheck.subtitle")}</p>
          </div>

          {devices.some((d) => d.isConnected) && (
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2 mb-3">
                <Smartphone className="w-5 h-5 text-primary" />
                <h3 className="font-semibold text-foreground">Connected Devices Monitoring</h3>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                {devices
                  .filter((d) => d.isConnected)
                  .map((d) => (
                    <p key={d.id}>{d.displayName} is syncing health data</p>
                  ))}
              </div>
            </Card>
          )}

          {step === "input" ? (
            <>
              {/* Input Section */}
              <Card className="p-6 md:p-8 space-y-8">
                {/* Vital Signs */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <div className="w-1 h-6 bg-primary rounded" />
                    {t("healthCheck.enterVitals")}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">{t("healthCheck.bloodPressure")}</label>
                      <input
                        type="text"
                        name="bloodPressure"
                        value={metrics.bloodPressure}
                        onChange={handleInputChange}
                        placeholder="120/80"
                        className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">{t("healthCheck.heartRate")}</label>
                      <input
                        type="number"
                        name="heartRate"
                        value={metrics.heartRate}
                        onChange={handleInputChange}
                        placeholder="72"
                        className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">{t("healthCheck.bloodSugar")}</label>
                      <input
                        type="number"
                        name="bloodSugar"
                        value={metrics.bloodSugar}
                        onChange={handleInputChange}
                        placeholder="100"
                        className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">{t("healthCheck.temperature")}</label>
                      <input
                        type="number"
                        name="temperature"
                        step="0.1"
                        value={metrics.temperature}
                        onChange={handleInputChange}
                        placeholder="37"
                        className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">{t("healthCheck.weight")}</label>
                      <input
                        type="number"
                        name="weight"
                        step="0.1"
                        value={metrics.weight}
                        onChange={handleInputChange}
                        placeholder="70"
                        className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="space-y-4">
                  <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                    <div className="w-1 h-6 bg-secondary rounded" />
                    {t("healthCheck.symptoms")}
                  </h2>
                  <p className="text-sm text-muted-foreground">{t("healthCheck.selectSymptoms")}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {commonSymptoms.map((symptom) => (
                      <button
                        key={symptom}
                        onClick={() => toggleSymptom(symptom)}
                        className={`p-3 rounded-lg border-2 transition text-left font-medium ${
                          metrics.symptoms.includes(symptom)
                            ? "border-secondary bg-secondary/10 text-secondary"
                            : "border-border bg-card text-foreground hover:border-border/50"
                        }`}
                      >
                        {symptom}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={analyzeHealth}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {t("healthCheck.analyzeHealth")}
                  </Button>
                </div>
              </Card>

              {/* Info Box */}
              <Card className="p-6 bg-primary/5 border-primary/20">
                <div className="space-y-3">
                  <h3 className="font-semibold text-primary">{t("support.helpfulResources")}</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Monitor your vitals at the same time each day for consistency</li>
                    <li>• Use calibrated medical devices for accurate readings</li>
                    <li>• Keep records of your measurements for pattern tracking</li>
                    <li>• Consult a healthcare professional for personalized advice</li>
                  </ul>
                </div>
              </Card>
            </>
          ) : results ? (
            <>
              {/* Results Section */}
              <div className="space-y-6">
                {/* Overall Status */}
                <Card
                  className={`p-6 md:p-8 border-l-4 ${
                    results.overallStatus === "critical"
                      ? "bg-destructive/5 border-destructive"
                      : results.overallStatus === "warning"
                        ? "bg-accent/10 border-accent"
                        : "bg-secondary/5 border-secondary"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {results.overallStatus === "critical" ? (
                      <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                    ) : results.overallStatus === "warning" ? (
                      <AlertTriangle className="w-6 h-6 text-accent-foreground flex-shrink-0 mt-1" />
                    ) : (
                      <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    )}
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-2 capitalize">
                        {results.overallStatus} Status
                      </h2>
                      <p className="text-muted-foreground">{results.recommendation}</p>
                    </div>
                  </div>
                </Card>

                {results.deviceAlerts.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                      <Smartphone className="w-5 h-5" />
                      Device Alerts
                    </h3>
                    {results.deviceAlerts.map((alert: any, idx: number) => (
                      <Card key={idx} className="p-4 border-l-4 border-primary bg-primary/5">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-primary">{alert.device}</p>
                            <p className="text-sm text-muted-foreground mt-1">{alert.alert}</p>
                            <p className="text-sm font-mono text-foreground mt-2">Reading: {alert.value}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

                {results.medicineAlerts.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-amber-600 flex items-center gap-2">
                      <Pill className="w-5 h-5" />
                      Medicine Alerts
                    </h3>
                    {results.medicineAlerts.map((alert: any, idx: number) => (
                      <Card key={idx} className="p-4 border-l-4 border-amber-600 bg-amber-50 dark:bg-amber-950/20">
                        <div className="flex items-start gap-3">
                          <Pill className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-amber-900 dark:text-amber-200">{alert.medicine}</p>
                            <p className="text-sm text-amber-800 dark:text-amber-300 mt-1">{alert.message}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Critical Flags */}
                {results.flags.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-destructive">{t("healthCheck.flags")}</h3>
                    {results.flags.map((flag: any, idx: number) => (
                      <Card key={idx} className="p-4 border-l-4 border-destructive bg-destructive/5">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="font-semibold text-destructive">{flag.metric}</p>
                            <p className="text-sm text-muted-foreground mt-1">{flag.message}</p>
                            <p className="text-sm font-mono text-foreground mt-2">Reading: {flag.value}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                    {/* Emergency Call CTA */}
                    <a href="tel:102" className="block">
                      <Button className="w-full bg-destructive hover:bg-destructive/90 text-white">
                        Call Ambulance (102)
                      </Button>
                    </a>
                  </div>
                )}

                {/* Warnings */}
                {results.warnings.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-accent-foreground">{t("emergency.selectEmergency")}</h3>
                    {results.warnings.map((warning: any, idx: number) => (
                      <Card key={idx} className="p-4 border-l-4 border-accent bg-accent/10">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-accent-foreground">{warning.metric}</p>
                            <p className="text-sm text-muted-foreground mt-1">{warning.message}</p>
                            <p className="text-sm font-mono text-foreground mt-2">Reading: {warning.value}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Symptoms Listed */}
                {results.symptoms.length > 0 && (
                  <Card className="p-6 bg-muted/50">
                    <h3 className="font-semibold text-foreground mb-3">{t("healthCheck.symptoms")}</h3>
                    <div className="flex flex-wrap gap-2">
                      {results.symptoms.map((symptom: string, idx: number) => (
                        <span
                          key={idx}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => {
                      setStep("input")
                      setMetrics({
                        bloodPressure: "120/80",
                        heartRate: "72",
                        bloodSugar: "100",
                        temperature: "37",
                        weight: "70",
                        symptoms: [],
                      })
                    }}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    {t("healthCheck.analyzeHealth")}
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </main>
    </div>
  )
}
