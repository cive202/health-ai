"use client"

import { useDevices } from "@/lib/device-context"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Smartphone, Watch, Zap } from "lucide-react"

export default function DeviceBar() {
  const { devices, connectDevice, disconnectDevice } = useDevices()
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  const getDeviceIcon = (deviceName: string) => {
    switch (deviceName) {
      case "smartwatch":
        return <Watch className="w-8 h-8" />
      case "smartring":
        return <Zap className="w-8 h-8" />
      case "smartbracelet":
        return <Smartphone className="w-8 h-8" />
      default:
        return <Smartphone className="w-8 h-8" />
    }
  }

  const getBatteryColor = (battery: number) => {
    if (battery >= 50) return "text-green-600"
    if (battery >= 20) return "text-yellow-600"
    return "text-red-600"
  }

  const handleToggleDevice = (deviceId: string, isConnected: boolean) => {
    if (isConnected) {
      disconnectDevice(deviceId)
    } else {
      connectDevice(deviceId)
    }
  }

  return (
    <Card className="p-6 bg-card border-border mb-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">📱 {t("devices.title")}</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {devices.map((device) => (
          <div
            key={device.id}
            className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="text-primary">{getDeviceIcon(device.name)}</div>
              <div className={`text-sm font-semibold ${getBatteryColor(device.battery)}`}>{device.battery}%</div>
            </div>

            <h4 className="font-semibold text-foreground mb-2">{device.displayName}</h4>

            <div className="space-y-2 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${device.isConnected ? "bg-green-500" : "bg-gray-400"}`}></div>
                {device.isConnected ? (
                  <>
                    <span className="font-medium text-green-600">Connected</span>
                  </>
                ) : (
                  <span className="text-gray-500">Not connected</span>
                )}
              </div>

              {device.isConnected && (
                <div className="text-xs text-muted-foreground">
                  {t("devices.lastSync")}:{" "}
                  {device.lastSync.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              )}
            </div>

            <Button
              onClick={() => handleToggleDevice(device.id, device.isConnected)}
              className={`w-full ${
                device.isConnected ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"
              }`}
            >
              {device.isConnected ? t("devices.disconnect") : t("devices.connect")}
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
