"use client"

import type React from "react"

import { useState, useRef } from "react"
import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, Camera, AlertCircle, CheckCircle } from "lucide-react"

export default function ScannerPage() {
  const [image, setImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const mockMedicineData: Record<string, any> = {
    paracetamol: {
      name: "Paracetamol (Acetaminophen)",
      brand: "Crocin, Dolo 650",
      dosage: "500-650 mg every 4-6 hours",
      maxDaily: "Maximum 4000 mg per day",
      uses: [
        "Fever reduction",
        "Mild to moderate pain relief",
        "Headaches and body aches",
        "General cold and flu symptoms",
      ],
      sideEffects: ["Liver damage (if overdosed)", "Allergic reactions", "Skin rashes"],
      warnings: [
        "Do not exceed 4g daily",
        "Avoid with alcohol",
        "Not recommended for patients with liver disease",
        "Consult doctor if pregnant",
      ],
      storage: "Store at room temperature (15-30°C), away from moisture",
    },
    aspirin: {
      name: "Aspirin (Acetylsalicylic Acid)",
      brand: "Ecosprin, Disprin",
      dosage: "300-500 mg every 4-6 hours",
      maxDaily: "Maximum 3000-4000 mg per day",
      uses: ["Pain relief", "Fever reduction", "Anti-inflammatory", "Heart disease prevention (low dose)"],
      sideEffects: ["Stomach upset", "Bleeding risk", "Allergic reactions", "Tinnitus (ringing in ears)"],
      warnings: [
        "Not for children under 12",
        "Avoid if you have ulcers",
        "Consult doctor before use with blood thinners",
        "Not safe during pregnancy",
      ],
      storage: "Store in a cool, dry place, away from direct sunlight",
    },
  }

  const analyzeImage = async (imageData: string) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      // Simulate AI processing - in production, this would call a real AI service
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock detection
      const detectedMedicines = ["paracetamol", "aspirin"]
      const randomMedicine = detectedMedicines[Math.floor(Math.random() * detectedMedicines.length)]

      setResult({
        detected: true,
        medicine: mockMedicineData[randomMedicine],
        confidence: 94,
      })
    } catch (err) {
      setError("Failed to analyze image. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageData = event.target?.result as string
        setImage(imageData)
        analyzeImage(imageData)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Medicine Scanner</h1>
            <p className="text-muted-foreground">
              Take a photo or upload an image of your medicine to get detailed information about dosage, uses, and side
              effects.
            </p>
          </div>

          {/* Upload Area */}
          {!image && (
            <Card className="p-8 md:p-12 border-2 border-dashed border-border hover:border-primary/50 transition">
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>

                <div className="text-center space-y-2">
                  <h2 className="text-xl font-semibold text-foreground">Upload or Take a Photo</h2>
                  <p className="text-muted-foreground">Choose a clear image of the medicine packaging or tablet</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <Button
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Take Photo
                  </Button>
                  <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="flex-1">
                    <Upload className="w-5 h-5 mr-2" />
                    Upload Image
                  </Button>
                </div>

                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </Card>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="space-y-4 text-center">
                <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin mx-auto" />
                <p className="text-muted-foreground">Analyzing medicine...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <Card className="p-6 border-l-4 border-destructive bg-destructive/5">
              <div className="flex gap-4">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h3 className="font-semibold text-destructive">Error</h3>
                  <p className="text-sm text-muted-foreground">{error}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setImage(null)
                      setError(null)
                    }}
                    className="mt-2"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Result Display */}
          {result && image && (
            <div className="space-y-6">
              {/* Image Preview */}
              <div className="relative rounded-lg overflow-hidden border border-border">
                <img src={image || "/placeholder.svg"} alt="Scanned medicine" className="w-full h-80 object-cover" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {result.confidence}% Match
                </div>
              </div>

              {/* Medicine Details */}
              <Card className="p-6 space-y-6 bg-card border-border">
                {/* Medicine Name */}
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-1">{result.medicine.name}</h2>
                    <p className="text-muted-foreground">Common brands: {result.medicine.brand}</p>
                  </div>
                </div>

                {/* Dosage Information */}
                <div className="bg-primary/5 p-4 rounded-lg space-y-2">
                  <h3 className="font-semibold text-primary">Dosage Information</h3>
                  <p className="text-foreground">{result.medicine.dosage}</p>
                  <p className="text-sm text-accent-foreground font-semibold bg-accent/20 p-2 rounded">
                    {result.medicine.maxDaily}
                  </p>
                </div>

                {/* Uses */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Uses</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {result.medicine.uses.map((use: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                        <p className="text-muted-foreground">{use}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Side Effects */}
                <div className="space-y-3 bg-destructive/5 p-4 rounded-lg">
                  <h3 className="font-semibold text-destructive">Possible Side Effects</h3>
                  <div className="space-y-1">
                    {result.medicine.sideEffects.map((effect: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                        <p className="text-muted-foreground text-sm">{effect}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Warnings */}
                <div className="space-y-3 bg-accent/10 p-4 rounded-lg border border-accent/30">
                  <h3 className="font-semibold text-accent-foreground">Important Warnings</h3>
                  <div className="space-y-1">
                    {result.medicine.warnings.map((warning: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent-foreground mt-2 flex-shrink-0" />
                        <p className="text-muted-foreground text-sm">{warning}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Storage */}
                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <h3 className="font-semibold text-foreground">Storage Instructions</h3>
                  <p className="text-muted-foreground text-sm">{result.medicine.storage}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    onClick={() => {
                      setImage(null)
                      setResult(null)
                    }}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    Scan Another Medicine
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Save to Health Records
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Info Box */}
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="space-y-3">
              <h3 className="font-semibold text-primary">Medical Disclaimer</h3>
              <p className="text-sm text-muted-foreground">
                This information is for educational purposes only and should not replace professional medical advice.
                Always consult with a healthcare provider before taking any medication. In case of emergency, call 102
                for ambulance services.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
