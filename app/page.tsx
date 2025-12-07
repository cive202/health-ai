"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Header from "@/components/header"
import EmergencyButton from "@/components/emergency-button"
import { AlertCircle, Camera, Heart, Phone, HelpCircle, Zap } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function Home() {
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      {/* Hero Section */}
      <main className="w-full">
        <section className="px-4 py-12 md:py-20 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="space-y-6 md:space-y-8 mb-12 md:mb-16">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance leading-tight text-foreground">
                  {t("home.title")}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-balance">{t("home.subtitle")}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link href="/scanner">
                  <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Camera className="w-5 h-5 mr-2" />
                    {t("home.scanMedicine")}
                  </Button>
                </Link>
                <Link href="/health-check">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    <Heart className="w-5 h-5 mr-2" />
                    {t("home.healthCheck")}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Feature 1: Emergency Services */}
              <Link href="/emergency">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card hover:bg-accent/5 border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-destructive" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-foreground">{t("home.emergencyServices")}</h3>
                      <p className="text-sm text-muted-foreground">{t("home.emergencyServicesDesc")}</p>
                    </div>
                  </div>
                </Card>
              </Link>

              {/* Feature 2: Medicine Scanner */}
              <Link href="/scanner">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card hover:bg-primary/5 border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Camera className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-foreground">{t("home.medicineIdentifier")}</h3>
                      <p className="text-sm text-muted-foreground">{t("home.medicineIdentifierDesc")}</p>
                    </div>
                  </div>
                </Card>
              </Link>

              {/* Feature 3: Health Monitoring */}
              <Link href="/health-check">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card hover:bg-secondary/5 border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                      <Heart className="w-6 h-6 text-secondary" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-foreground">{t("home.healthMonitoring")}</h3>
                      <p className="text-sm text-muted-foreground">{t("home.healthMonitoringDesc")}</p>
                    </div>
                  </div>
                </Card>
              </Link>

              {/* Feature 4: Call Emergency */}
              <Link href="/emergency?tab=call">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card hover:bg-destructive/5 border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <Phone className="w-6 h-6 text-destructive" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-foreground">{t("home.emergencyCall")}</h3>
                      <p className="text-sm text-muted-foreground">{t("home.emergencyCallDesc")}</p>
                    </div>
                  </div>
                </Card>
              </Link>

              {/* Feature 5: Health Alerts */}
              <Link href="/alerts">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card hover:bg-accent/5 border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-accent" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-foreground">{t("home.healthAlerts")}</h3>
                      <p className="text-sm text-muted-foreground">{t("home.healthAlertsDesc")}</p>
                    </div>
                  </div>
                </Card>
              </Link>

              {/* Feature 6: Support */}
              <Link href="/support">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card hover:bg-muted/5 border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-muted/10 flex items-center justify-center">
                      <HelpCircle className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-foreground">{t("home.helpSupport")}</h3>
                      <p className="text-sm text-muted-foreground">{t("home.helpSupportDesc")}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Info Banner */}
        <section className="px-4 py-8 md:py-12 bg-primary/5 border-y border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-3">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">{t("home.coveringNepal")}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">{t("home.coveringNepalDesc")}</p>
            </div>
          </div>
        </section>
      </main>

      {/* Emergency Button - Fixed */}
      <EmergencyButton />
    </div>
  )
}
