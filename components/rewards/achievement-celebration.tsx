"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Trophy, Star, Zap } from "lucide-react"
import { getBadge, getRarityColor } from "@/lib/badges"

interface AchievementCelebrationProps {
  badgeId: string | null
  xpGained?: number
  levelUp?: boolean
  newLevel?: number
  onClose: () => void
}

export function AchievementCelebration({ badgeId, xpGained, levelUp, newLevel, onClose }: AchievementCelebrationProps) {
  const [isVisible, setIsVisible] = useState(false)
  const badge = badgeId ? getBadge(badgeId) : null

  useEffect(() => {
    if (badgeId || xpGained || levelUp) {
      setIsVisible(true)
    }
  }, [badgeId, xpGained, levelUp])

  if (!isVisible) return null

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(onClose, 300)
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card
        className={`max-w-md w-full border-2 ${levelUp ? "border-accent" : badge ? getRarityColor(badge.rarity) : "border-primary/30"} animate-in zoom-in-95 duration-300`}
      >
        <CardContent className="p-8 text-center relative">
          <Button variant="ghost" size="sm" className="absolute top-2 right-2 rounded-full" onClick={handleClose}>
            <X className="w-4 h-4" />
          </Button>

          {levelUp && (
            <div className="mb-6">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Star className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Level Up!</h2>
              <p className="text-xl text-accent mb-2">Level {newLevel}</p>
              <p className="text-muted-foreground">You're getting stronger!</p>
            </div>
          )}

          {badge && (
            <div className="mb-6">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">{badge.icon}</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Badge Earned!</h2>
              <h3 className="text-xl text-primary mb-2">{badge.name}</h3>
              <p className="text-muted-foreground mb-4">{badge.description}</p>
              <Badge className={getRarityColor(badge.rarity)}>
                {badge.rarity.charAt(0).toUpperCase() + badge.rarity.slice(1)}
              </Badge>
            </div>
          )}

          {xpGained && (
            <div className="mb-6">
              <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2">XP Gained!</h3>
              <p className="text-2xl text-secondary font-bold">+{xpGained} XP</p>
            </div>
          )}

          <Button onClick={handleClose} className="w-full rounded-xl">
            <Trophy className="w-4 h-4 mr-2" />
            Awesome!
          </Button>
        </CardContent>
      </Card>

      {/* Confetti Animation */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random()}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
