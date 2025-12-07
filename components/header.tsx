"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import LanguageSwitcher from "./language-switcher"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Settings, User, LogOut } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <span className="font-bold text-lg text-foreground hidden sm:inline">MediAI</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/scanner"
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
          >
            {t("nav.scanner")}
          </Link>
          <Link
            href="/health-check"
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
          >
            {t("nav.healthCheck")}
          </Link>
          <Link
            href="/emergency"
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
          >
            {t("nav.emergency")}
          </Link>
          <Link
            href="/first-aid"
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
          >
            {t("nav.firstAid")}
          </Link>
          <Link
            href="/support"
            className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
          >
            {t("nav.support")}
          </Link>
        </nav>

        {/* Right Side - Language Switcher + User Menu */}
        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                <User className="w-4 h-4" />
                <span className="sr-only">User menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                  <Link href="/profile">{t("nav.profile")}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/chatbot">{t("nav.chatbot")}</Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg transition">
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
            <nav className="flex flex-col gap-1 p-4">
              <Link
                href="/scanner"
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                {t("nav.scanner")}
              </Link>
              <Link
                href="/health-check"
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                {t("nav.healthCheck")}
              </Link>
              <Link
                href="/emergency"
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                {t("nav.emergency")}
              </Link>
              <Link
                href="/first-aid"
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                {t("nav.firstAid")}
              </Link>
              <Link
                href="/support"
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                {t("nav.support")}
              </Link>
              <Link
                href="/profile"
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition"
              >
                {t("nav.profile")}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
