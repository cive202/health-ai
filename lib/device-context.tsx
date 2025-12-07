"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

interface Device {
  id: string
  name: "smartwatch" | "smartring" | "smartbracelet"
  displayName: string
  battery: number
  isConnected: boolean
  lastSync: Date
}

interface DeviceContextType {
  devices: Device[]
  connectDevice: (deviceId: string) => void
  disconnectDevice: (deviceId: string) => void
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined)

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [devices, setDevices] = useState<Device[]>([
    {
      id: "watch-1",
      name: "smartwatch",
      displayName: "Smart Watch",
      battery: 65,
      isConnected: false,
      lastSync: new Date(),
    },
    {
      id: "ring-1",
      name: "smartring",
      displayName: "Smart Ring",
      battery: 42,
      isConnected: false,
      lastSync: new Date(),
    },
    {
      id: "bracelet-1",
      name: "smartbracelet",
      displayName: "Smart Bracelet",
      battery: 78,
      isConnected: false,
      lastSync: new Date(),
    },
  ])

  const connectDevice = (deviceId: string) => {
    setDevices((prev) => prev.map((d) => (d.id === deviceId ? { ...d, isConnected: true, lastSync: new Date() } : d)))
  }

  const disconnectDevice = (deviceId: string) => {
    setDevices((prev) => prev.map((d) => (d.id === deviceId ? { ...d, isConnected: false } : d)))
  }

  return (
    <DeviceContext.Provider value={{ devices, connectDevice, disconnectDevice }}>{children}</DeviceContext.Provider>
  )
}

export function useDevices() {
  const context = useContext(DeviceContext)
  if (!context) {
    throw new Error("useDevices must be used within DeviceProvider")
  }
  return context
}
