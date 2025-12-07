"use client"

import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, AlertTriangle, Bell } from "lucide-react"

export default function AlertsPage() {
  const alerts = [
    {
      type: "critical",
      title: "High Blood Pressure Detected",
      description: "Your recent check showed BP of 145/92. This is elevated. Please consult a doctor.",
      time: "2 hours ago",
      action: "View Results",
    },
    {
      type: "warning",
      title: "Unusual Heart Rate",
      description: "Heart rate of 102 bpm detected. Rest and monitor. Check again in an hour.",
      time: "5 hours ago",
      action: "Schedule Check",
    },
    {
      type: "info",
      title: "Health Check Reminder",
      description: "It's been 7 days since your last health check. Time for a regular monitoring session.",
      time: "1 day ago",
      action: "Start Check",
    },
    {
      type: "success",
      title: "All Vitals Normal",
      description: "Your health check from yesterday showed all vitals within normal range. Great job!",
      time: "1 day ago",
      action: "View Details",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground flex items-center gap-3">
              <Bell className="w-8 h-8" />
              Health Alerts
            </h1>
            <p className="text-muted-foreground">
              Stay updated with important notifications about your health and system updates.
            </p>
          </div>

          {/* Alerts List */}
          <div className="space-y-4">
            {alerts.map((alert, idx) => (
              <Card
                key={idx}
                className={`p-6 border-l-4 ${
                  alert.type === "critical"
                    ? "bg-destructive/5 border-destructive"
                    : alert.type === "warning"
                      ? "bg-accent/10 border-accent"
                      : alert.type === "success"
                        ? "bg-secondary/5 border-secondary"
                        : "bg-primary/5 border-primary"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    {alert.type === "critical" && <AlertCircle className="w-6 h-6 text-destructive" />}
                    {alert.type === "warning" && <AlertTriangle className="w-6 h-6 text-accent-foreground" />}
                    {alert.type === "success" && <CheckCircle className="w-6 h-6 text-secondary" />}
                    {alert.type === "info" && <Bell className="w-6 h-6 text-primary" />}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{alert.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">{alert.time}</p>
                  </div>

                  <Button size="sm" variant="outline" className="bg-transparent">
                    {alert.action}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Info Card */}
          <Card className="p-6 bg-muted/50 border-border">
            <h3 className="font-semibold text-foreground mb-3">Notification Settings</h3>
            <p className="text-sm text-muted-foreground mb-4">
              You can manage your alert preferences to receive notifications about health checks, medications, and
              general reminders.
            </p>
            <Button className="bg-primary hover:bg-primary/90">Manage Notifications</Button>
          </Card>
        </div>
      </main>
    </div>
  )
}
