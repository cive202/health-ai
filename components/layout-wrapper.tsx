"use client"

import type React from "react"
import { LanguageProvider } from "@/lib/language-context"
import { DeviceProvider } from "@/lib/device-context"

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <DeviceProvider>{children}</DeviceProvider>
    </LanguageProvider>
  )
}
