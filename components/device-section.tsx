"use client"

import { Bluetooth, Battery, Wifi, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDevices } from "@/lib/device-context"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function DeviceSection() {
  const { devices, connectDevice, disconnectDevice } = useDevices()
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 px-4 py-3">
        <Bluetooth className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-foreground">{t("devices.title")}</h3>
      </div>

      <div className="space-y-3 px-4">
        {devices.map((device) => (
          <div key={device.id} className="bg-card border border-border rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bluetooth className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{device.displayName}</p>
                  <p className="text-xs text-muted-foreground">
                    {device.isConnected
                      ? `${t("devices.lastSync")}: ${device.lastSync.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                      : t("devices.notConnected")}
                  </p>
                </div>
              </div>
              {device.isConnected ? (
                <Wifi className="w-4 h-4 text-green-500" />
              ) : (
                <WifiOff className="w-4 h-4 text-muted-foreground" />
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Battery className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground">{device.battery}%</span>
              </div>
              <span
                className={`text-xs font-medium ${device.battery > 50 ? "text-green-600" : device.battery > 20 ? "text-yellow-600" : "text-red-600"}`}
              >
                {device.battery > 50
                  ? t("devices.good")
                  : device.battery > 20
                    ? t("devices.low")
                    : t("devices.critical")}
              </span>
            </div>

            <Button
              onClick={() => (device.isConnected ? disconnectDevice(device.id) : connectDevice(device.id))}
              className={`w-full text-sm ${
                device.isConnected
                  ? "bg-destructive/10 hover:bg-destructive/20 text-destructive"
                  : "bg-primary hover:bg-primary/90 text-primary-foreground"
              }`}
              variant={device.isConnected ? "outline" : "default"}
            >
              {device.isConnected ? t("devices.disconnect") : t("devices.connect")}
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
