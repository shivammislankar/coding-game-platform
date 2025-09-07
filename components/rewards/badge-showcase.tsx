"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Lock } from "lucide-react"
import { getRarityColor, BADGES } from "@/lib/badges"

interface BadgeShowcaseProps {
  earnedBadges: string[]
  showAll?: boolean
}

export function BadgeShowcase({ earnedBadges, showAll = false }: BadgeShowcaseProps) {
  const allBadges = Object.values(BADGES)
  const displayBadges = showAll ? allBadges : allBadges.filter((badge) => earnedBadges.includes(badge.id))

  if (!showAll && displayBadges.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Trophy className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Badges Yet</h3>
          <p className="text-muted-foreground">Complete challenges to earn your first badge!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {displayBadges.map((badge) => {
        const isEarned = earnedBadges.includes(badge.id)

        return (
          <Card
            key={badge.id}
            className={`border-2 transition-all hover:scale-105 ${
              isEarned ? getRarityColor(badge.rarity) : "border-muted/30 bg-muted/5 opacity-60"
            }`}
          >
            <CardContent className="p-4 text-center">
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ${
                  isEarned ? "bg-background" : "bg-muted/50"
                }`}
              >
                {isEarned ? (
                  <span className="text-3xl">{badge.icon}</span>
                ) : (
                  <Lock className="w-6 h-6 text-muted-foreground" />
                )}
              </div>

              <h4 className={`font-semibold text-sm mb-1 ${isEarned ? "" : "text-muted-foreground"}`}>{badge.name}</h4>

              <p className={`text-xs mb-2 ${isEarned ? "text-muted-foreground" : "text-muted-foreground/60"}`}>
                {badge.description}
              </p>

              <Badge variant="outline" className={`text-xs ${isEarned ? "" : "opacity-50"}`}>
                {badge.rarity}
              </Badge>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
