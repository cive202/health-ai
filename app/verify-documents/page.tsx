"use client"

import type React from "react"

import { useState, useRef } from "react"
import Header from "@/components/header"
import EmergencyButton from "@/components/emergency-button"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, CheckCircle2, AlertCircle, X, Eye } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

interface VerifiedDocument {
  id: string
  type: "doctor-report" | "blood-group" | "allergies" | "prescription"
  fileName: string
  uploadDate: string
  extractedData: {
    bloodGroup?: string
    allergies?: string[]
    diseases?: string[]
    doctorName?: string
    date?: string
    findings?: string
  }
  verificationStatus: "verified" | "pending" | "failed"
  confidence: number
}

export default function VerifyDocumentsPage() {
  const [documents, setDocuments] = useState<VerifiedDocument[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState<VerifiedDocument | null>(null)
  const [showPreview, setShowPreview] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    setLoading(true)

    for (const file of Array.from(files)) {
      try {
        const formData = new FormData()
        formData.append("file", file)

        const response = await fetch("/api/ocr", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error("OCR processing failed")
        }

        const data = await response.json()

        const newDocument: VerifiedDocument = {
          id: Date.now().toString(),
          type: "doctor-report",
          fileName: file.name,
          uploadDate: new Date().toLocaleDateString(),
          extractedData: data.extractedData,
          verificationStatus: data.confidence > 0.8 ? "verified" : "pending",
          confidence: data.confidence,
        }

        setDocuments((prev) => [...prev, newDocument])
      } catch (error) {
        console.error("[v0] OCR error:", error)
      }
    }

    setLoading(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removeDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
      case "pending":
        return "bg-yellow-50 border-yellow-200 dark:bg-yellow-950 dark:border-yellow-800"
      default:
        return "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
      case "pending":
        return <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
      default:
        return <X className="w-5 h-5 text-red-600 dark:text-red-400" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="w-full">
        <section className="px-4 py-8 md:py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Document Verification</h1>
              <p className="text-muted-foreground">Upload medical documents for OCR verification and data extraction</p>
            </div>

            {/* Alert Box */}
            <Card className="p-4 mb-6 bg-accent/5 border-accent/20 flex gap-3">
              <AlertCircle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-semibold mb-1">Verified Documents</p>
                <p className="text-muted-foreground">
                  Upload doctor reports, lab reports, and medical certificates. Our OCR system will extract and verify
                  critical health information like blood group and allergies.
                </p>
              </div>
            </Card>

            {/* Upload Section */}
            <Card className="p-8 bg-card border-border border-dashed mb-8">
              <div className="text-center space-y-4">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Upload Medical Documents</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop or click to select PDF, JPG, or PNG files
                  </p>
                </div>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    disabled={loading}
                    className="hidden"
                  />
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90"
                  >
                    {loading ? "Processing..." : "Select Files"}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Tabs for Document Types */}
            {documents.length > 0 && (
              <Tabs defaultValue="all" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 bg-muted">
                  <TabsTrigger value="all">All ({documents.length})</TabsTrigger>
                  <TabsTrigger value="verified">
                    Verified ({documents.filter((d) => d.verificationStatus === "verified").length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                  {documents.map((doc) => (
                    <Card
                      key={doc.id}
                      className={`p-6 border ${getStatusColor(doc.verificationStatus)} cursor-pointer transition-all hover:shadow-md`}
                      onClick={() => {
                        setSelectedDocument(doc)
                        setShowPreview(true)
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          {getStatusIcon(doc.verificationStatus)}
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{doc.fileName}</h3>
                            <p className="text-sm text-muted-foreground mb-3">{doc.uploadDate}</p>

                            {/* Extracted Data Preview */}
                            <div className="space-y-2">
                              {doc.extractedData.bloodGroup && (
                                <div className="flex items-center gap-2 text-sm">
                                  <span className="font-medium text-foreground">Blood Group:</span>
                                  <span className="text-muted-foreground">{doc.extractedData.bloodGroup}</span>
                                </div>
                              )}
                              {doc.extractedData.allergies && doc.extractedData.allergies.length > 0 && (
                                <div className="flex items-center gap-2 text-sm">
                                  <span className="font-medium text-foreground">Allergies:</span>
                                  <span className="text-muted-foreground">
                                    {doc.extractedData.allergies.join(", ")}
                                  </span>
                                </div>
                              )}
                              {doc.extractedData.doctorName && (
                                <div className="flex items-center gap-2 text-sm">
                                  <span className="font-medium text-foreground">Doctor:</span>
                                  <span className="text-muted-foreground">{doc.extractedData.doctorName}</span>
                                </div>
                              )}
                            </div>

                            {/* Confidence Badge */}
                            <div className="mt-3 flex items-center gap-2">
                              <div className="text-xs font-medium text-foreground">
                                Confidence: {Math.round(doc.confidence * 100)}%
                              </div>
                              <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${
                                    doc.confidence > 0.8
                                      ? "bg-green-500"
                                      : doc.confidence > 0.5
                                        ? "bg-yellow-500"
                                        : "bg-red-500"
                                  }`}
                                  style={{ width: `${doc.confidence * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedDocument(doc)
                              setShowPreview(true)
                            }}
                            className="bg-transparent"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeDocument(doc.id)
                            }}
                            className="bg-transparent text-destructive hover:text-destructive"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="verified" className="space-y-4">
                  {documents
                    .filter((d) => d.verificationStatus === "verified")
                    .map((doc) => (
                      <Card key={doc.id} className={`p-6 border ${getStatusColor(doc.verificationStatus)}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            {getStatusIcon(doc.verificationStatus)}
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">{doc.fileName}</h3>
                              <p className="text-sm text-muted-foreground">{doc.uploadDate}</p>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeDocument(doc.id)}
                            className="bg-transparent text-destructive hover:text-destructive"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                </TabsContent>
              </Tabs>
            )}

            {/* Preview Modal */}
            {showPreview && selectedDocument && (
              <div
                className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                onClick={() => setShowPreview(false)}
              >
                <Card className="bg-card border-border max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                  <div className="p-6 border-b border-border flex items-center justify-between">
                    <h2 className="text-xl font-bold text-foreground">{selectedDocument.fileName}</h2>
                    <button onClick={() => setShowPreview(false)} className="p-2 hover:bg-muted rounded-lg transition">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6 space-y-6">
                    <div>
                      <h3 className="font-semibold text-foreground mb-3">Extracted Information</h3>
                      <div className="space-y-2 text-sm">
                        {selectedDocument.extractedData.bloodGroup && (
                          <p>
                            <span className="font-medium text-foreground">Blood Group:</span>{" "}
                            <span className="text-muted-foreground">{selectedDocument.extractedData.bloodGroup}</span>
                          </p>
                        )}
                        {selectedDocument.extractedData.allergies &&
                          selectedDocument.extractedData.allergies.length > 0 && (
                            <p>
                              <span className="font-medium text-foreground">Allergies:</span>{" "}
                              <span className="text-muted-foreground">
                                {selectedDocument.extractedData.allergies.join(", ")}
                              </span>
                            </p>
                          )}
                        {selectedDocument.extractedData.diseases &&
                          selectedDocument.extractedData.diseases.length > 0 && (
                            <p>
                              <span className="font-medium text-foreground">Diseases:</span>{" "}
                              <span className="text-muted-foreground">
                                {selectedDocument.extractedData.diseases.join(", ")}
                              </span>
                            </p>
                          )}
                        {selectedDocument.extractedData.doctorName && (
                          <p>
                            <span className="font-medium text-foreground">Doctor Name:</span>{" "}
                            <span className="text-muted-foreground">{selectedDocument.extractedData.doctorName}</span>
                          </p>
                        )}
                        {selectedDocument.extractedData.date && (
                          <p>
                            <span className="font-medium text-foreground">Date:</span>{" "}
                            <span className="text-muted-foreground">{selectedDocument.extractedData.date}</span>
                          </p>
                        )}
                        {selectedDocument.extractedData.findings && (
                          <p>
                            <span className="font-medium text-foreground">Findings:</span>{" "}
                            <span className="text-muted-foreground">{selectedDocument.extractedData.findings}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Verification Details</h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        Status: <span className="font-medium capitalize">{selectedDocument.verificationStatus}</span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Confidence: {Math.round(selectedDocument.confidence * 100)}%
                      </p>
                    </div>

                    <Button className="w-full bg-primary hover:bg-primary/90" onClick={() => setShowPreview(false)}>
                      Close
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </section>
      </main>

      <EmergencyButton />
    </div>
  )
}
