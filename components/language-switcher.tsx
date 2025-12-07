"use client"

import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"
import DeviceSection from "./device-section"
import { getTranslation } from "@/lib/i18n"

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full bg-transparent">
          <Globe className="w-4 h-4" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        {/* Language Selection */}
        <DropdownMenuLabel>{t("language.selectLanguage")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as "en" | "ne")}>
          <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="ne">नेपाली</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>

        {/* Separator */}
        <DropdownMenuSeparator />

        {/* Device Section */}
        <DeviceSection />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
