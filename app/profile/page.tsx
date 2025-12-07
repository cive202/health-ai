"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import EmergencyButton from "@/components/emergency-button"
import DeviceBar from "@/components/device-bar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Plus, Trash2, Edit2, Save } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface HealthProfile {
  personalInfo: {
    name: string
    age: string
    gender: string
    emergencyContact: string
    emergencyPhone: string
  }
  medicalHistory: {
    bloodGroup: string
    allergies: string[]
    diseases: string[]
    surgeries: string[]
  }
  medicines: {
    name: string
    dosage: string
    frequency: string
    reason: string
  }[]
}

const BLOOD_GROUPS = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"]
const COMMON_DISEASES = ["Diabetes", "Hypertension", "Asthma", "Heart Disease", "Thyroid", "Other"]

export default function ProfilePage() {
  const [profile, setProfile] = useState<HealthProfile>({
    personalInfo: {
      name: "",
      age: "",
      gender: "",
      emergencyContact: "",
      emergencyPhone: "",
    },
    medicalHistory: {
      bloodGroup: "",
      allergies: [],
      diseases: [],
      surgeries: [],
    },
    medicines: [],
  })

  const [newAllergy, setNewAllergy] = useState("")
  const [newDisease, setNewDisease] = useState("")
  const [newSurgery, setNewSurgery] = useState("")
  const [newMedicine, setNewMedicine] = useState({
    name: "",
    dosage: "",
    frequency: "",
    reason: "",
  })
  const [editingMedicineIndex, setEditingMedicineIndex] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  // Load profile from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("healthProfile")
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    }
  }, [])

  // Save profile to localStorage
  const handleSaveProfile = () => {
    localStorage.setItem("healthProfile", JSON.stringify(profile))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const addAllergy = () => {
    if (newAllergy.trim()) {
      setProfile((prev) => ({
        ...prev,
        medicalHistory: {
          ...prev.medicalHistory,
          allergies: [...prev.medicalHistory.allergies, newAllergy],
        },
      }))
      setNewAllergy("")
    }
  }

  const removeAllergy = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      medicalHistory: {
        ...prev.medicalHistory,
        allergies: prev.medicalHistory.allergies.filter((_, i) => i !== index),
      },
    }))
  }

  const addDisease = (disease: string) => {
    if (disease && !profile.medicalHistory.diseases.includes(disease)) {
      setProfile((prev) => ({
        ...prev,
        medicalHistory: {
          ...prev.medicalHistory,
          diseases: [...prev.medicalHistory.diseases, disease],
        },
      }))
    }
  }

  const removeDisease = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      medicalHistory: {
        ...prev.medicalHistory,
        diseases: prev.medicalHistory.diseases.filter((_, i) => i !== index),
      },
    }))
  }

  const addMedicine = () => {
    if (newMedicine.name.trim()) {
      if (editingMedicineIndex !== null) {
        const updatedMedicines = [...profile.medicines]
        updatedMedicines[editingMedicineIndex] = newMedicine
        setProfile((prev) => ({
          ...prev,
          medicines: updatedMedicines,
        }))
        setEditingMedicineIndex(null)
      } else {
        setProfile((prev) => ({
          ...prev,
          medicines: [...prev.medicines, newMedicine],
        }))
      }
      setNewMedicine({ name: "", dosage: "", frequency: "", reason: "" })
    }
  }

  const removeMedicine = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((_, i) => i !== index),
    }))
  }

  const editMedicine = (index: number) => {
    setNewMedicine(profile.medicines[index])
    setEditingMedicineIndex(index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />
      <DeviceBar />

      <main className="w-full">
        <section className="px-4 py-8 md:py-12 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{t("profile.title")}</h1>
              <p className="text-muted-foreground">Manage your health records and medical information</p>
            </div>

            {/* Success Message */}
            {saved && (
              <Card className="p-4 mb-6 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                <p className="text-sm font-medium text-green-700 dark:text-green-300">Profile saved successfully</p>
              </Card>
            )}

            {/* Alert Box */}
            <Card className="p-4 mb-6 bg-accent/5 border-accent/20 flex gap-3">
              <AlertCircle className="w-5 h-5 text-accent-foreground flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-semibold mb-1">Important Information</p>
                <p className="text-muted-foreground">
                  Keep your health information up-to-date. This data will be shared with emergency services during
                  urgent situations.
                </p>
              </div>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-muted">
                <TabsTrigger value="personal">{t("profile.personalInfo")}</TabsTrigger>
                <TabsTrigger value="medical">{t("profile.medicalHistory")}</TabsTrigger>
                <TabsTrigger value="medicines">{t("profile.currentMedicines")}</TabsTrigger>
              </TabsList>

              {/* Personal Information Tab */}
              <TabsContent value="personal" className="space-y-6">
                <Card className="p-6 bg-card border-border">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Full Name</label>
                      <Input
                        value={profile.personalInfo.name}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, name: e.target.value },
                          }))
                        }
                        placeholder="Your full name"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Age</label>
                      <Input
                        type="number"
                        value={profile.personalInfo.age}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, age: e.target.value },
                          }))
                        }
                        placeholder="Your age"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Gender</label>
                      <Select
                        value={profile.personalInfo.gender}
                        onValueChange={(value) =>
                          setProfile((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, gender: value },
                          }))
                        }
                      >
                        <SelectTrigger className="bg-input">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Blood Group</label>
                      <Select
                        value={profile.medicalHistory.bloodGroup}
                        onValueChange={(value) =>
                          setProfile((prev) => ({
                            ...prev,
                            medicalHistory: { ...prev.medicalHistory, bloodGroup: value },
                          }))
                        }
                      >
                        <SelectTrigger className="bg-input">
                          <SelectValue placeholder="Select blood group" />
                        </SelectTrigger>
                        <SelectContent>
                          {BLOOD_GROUPS.map((bg) => (
                            <SelectItem key={bg} value={bg}>
                              {bg}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Emergency Contact Name</label>
                      <Input
                        value={profile.personalInfo.emergencyContact}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, emergencyContact: e.target.value },
                          }))
                        }
                        placeholder="Contact person's name"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Emergency Phone Number</label>
                      <Input
                        value={profile.personalInfo.emergencyPhone}
                        onChange={(e) =>
                          setProfile((prev) => ({
                            ...prev,
                            personalInfo: { ...prev.personalInfo, emergencyPhone: e.target.value },
                          }))
                        }
                        placeholder="+977 98XXXXXXXX"
                        className="bg-input"
                      />
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Medical History Tab */}
              <TabsContent value="medical" className="space-y-6">
                {/* Allergies */}
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">{t("profile.allergies")}</h3>
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <Input
                        value={newAllergy}
                        onChange={(e) => setNewAllergy(e.target.value)}
                        placeholder="E.g., Penicillin, Shellfish, Lactose"
                        className="flex-1 bg-input"
                        onKeyPress={(e) => e.key === "Enter" && addAllergy()}
                      />
                      <Button onClick={addAllergy} className="bg-primary hover:bg-primary/90">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {profile.medicalHistory.allergies.map((allergy, idx) => (
                        <div
                          key={idx}
                          className="bg-accent/10 px-3 py-2 rounded-full flex items-center gap-2 text-sm text-foreground"
                        >
                          {allergy}
                          <button
                            onClick={() => removeAllergy(idx)}
                            className="text-muted-foreground hover:text-destructive transition"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Current Diseases */}
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">{t("profile.diseases")}</h3>
                  <div className="space-y-3">
                    <Select onValueChange={addDisease}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="Select or add disease" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMMON_DISEASES.map((disease) => (
                          <SelectItem key={disease} value={disease}>
                            {disease}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <div className="flex flex-wrap gap-2">
                      {profile.medicalHistory.diseases.map((disease, idx) => (
                        <div
                          key={idx}
                          className="bg-destructive/10 px-3 py-2 rounded-full flex items-center gap-2 text-sm text-foreground"
                        >
                          {disease}
                          <button
                            onClick={() => removeDisease(idx)}
                            className="text-muted-foreground hover:text-destructive transition"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Current Medicines Tab */}
              <TabsContent value="medicines" className="space-y-6">
                {/* Add/Edit Medicine Form */}
                <Card className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    {editingMedicineIndex !== null ? "Edit Medicine" : "Add New Medicine"}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Medicine Name</label>
                      <Input
                        value={newMedicine.name}
                        onChange={(e) =>
                          setNewMedicine((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="E.g., Aspirin, Ibuprofen"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Dosage</label>
                      <Input
                        value={newMedicine.dosage}
                        onChange={(e) =>
                          setNewMedicine((prev) => ({
                            ...prev,
                            dosage: e.target.value,
                          }))
                        }
                        placeholder="E.g., 500mg"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Frequency</label>
                      <Input
                        value={newMedicine.frequency}
                        onChange={(e) =>
                          setNewMedicine((prev) => ({
                            ...prev,
                            frequency: e.target.value,
                          }))
                        }
                        placeholder="E.g., Twice daily"
                        className="bg-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Reason</label>
                      <Input
                        value={newMedicine.reason}
                        onChange={(e) =>
                          setNewMedicine((prev) => ({
                            ...prev,
                            reason: e.target.value,
                          }))
                        }
                        placeholder="E.g., Pain relief"
                        className="bg-input"
                      />
                    </div>
                  </div>
                  <Button onClick={addMedicine} className="w-full bg-primary hover:bg-primary/90">
                    <Save className="w-4 h-4 mr-2" />
                    {editingMedicineIndex !== null ? "Update Medicine" : "Add Medicine"}
                  </Button>
                </Card>

                {/* Medicines List */}
                <div className="space-y-3">
                  {profile.medicines.length === 0 ? (
                    <Card className="p-6 bg-muted border-border text-center">
                      <p className="text-muted-foreground">No medicines added yet</p>
                    </Card>
                  ) : (
                    profile.medicines.map((medicine, idx) => (
                      <Card key={idx} className="p-4 bg-card border-border">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">{medicine.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {medicine.dosage} • {medicine.frequency}
                            </p>
                            <p className="text-sm text-muted-foreground">Reason: {medicine.reason}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => editMedicine(idx)}
                              className="p-2 hover:bg-muted rounded transition text-primary"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => removeMedicine(idx)}
                              className="p-2 hover:bg-muted rounded transition text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>
            </Tabs>

            {/* Save Button */}
            <div className="mt-8 flex justify-end">
              <Button size="lg" onClick={handleSaveProfile} className="bg-primary hover:bg-primary/90">
                <Save className="w-5 h-5 mr-2" />
                Save Health Profile
              </Button>
            </div>
          </div>
        </section>
      </main>

      <EmergencyButton />
    </div>
  )
}
