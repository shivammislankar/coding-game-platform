"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { Home, Code, Trophy, Users, User, LogOut, Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuth()
  const pathname = usePathname()

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/playground", label: "Playground", icon: Code },
    { href: "/multiplayer", label: "Multiplayer", icon: Users },
    { href: "/profile", label: "Profile", icon: Trophy },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center space-x-2 hover-scale transition-smooth">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center animate-pulse-glow">
              <Code className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold animate-gradient-text">CodeQuest</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-smooth hover-scale focus-ring ${
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground animate-pulse-glow"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center animate-bounce-gentle">
                  <User className="w-4 h-4 text-secondary-foreground" />
                </div>
                <span className="text-foreground font-medium">{user.displayName || "Coder"}</span>
                <div className="flex items-center space-x-1 bg-secondary/20 px-2 py-1 rounded-full">
                  <Trophy className="w-3 h-3 text-secondary" />
                  <span className="text-xs font-bold text-secondary">{user.xp || 0} XP</span>
                </div>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={logout} className="hover-scale transition-smooth focus-ring">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden hover-scale transition-smooth focus-ring"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-smooth hover-scale focus-ring ${
                    isActive(item.href)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
            {user && (
              <div className="flex items-center justify-between px-3 py-2 border-t border-border mt-4 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-secondary-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{user.displayName || "Coder"}</div>
                    <div className="text-xs text-muted-foreground">{user.xp || 0} XP</div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={logout} className="hover-scale transition-smooth focus-ring">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
