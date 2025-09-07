"use client"

import type React from "react"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Star, Code } from "lucide-react"

interface Activity {
  id: string
  type: "badge" | "challenge" | "level" | "multiplayer"
  title: string
  description: string
  timestamp: string
  icon: React.ComponentType<any>
  color: string
}

export function RecentActivity() {
  const { userProfile } = useAuth()

  if (!userProfile) return null

  const activities: Activity[] = []

  // Add recent badges
  if (userProfile.badges.length > 0) {
    const recentBadges = userProfile.badges.slice(-2)
    recentBadges.forEach((badge, index) => {
      activities.push({
        id: `badge-${badge.id}`,
        type: "badge",
        title: `${badge.name} Badge Earned!`,
        description: badge.description,
        timestamp: badge.earnedAt ? new Date(badge.earnedAt).toLocaleDateString() : "Recently",
        icon: Trophy,
        color: "text-accent",
      })
    })
  }

  // Add level up activity if user has XP
  if (userProfile.xp > 0) {
    const currentLevel = Math.floor(userProfile.xp / 100) + 1
    activities.push({
      id: "level",
      type: "level",
      title: `Level ${currentLevel} Reached!`,
      description: `You have ${userProfile.xp} XP total`,
      timestamp: "Recently",
      icon: Star,
      color: "text-secondary",
    })
  }

  // Show welcome message if no activities
  if (activities.length === 0) {
    activities.push({
      id: "welcome",
      type: "challenge",
      title: "Welcome to CodeQuest!",
      description: "Start your first challenge to see your progress here",
      timestamp: "Now",
      icon: Code,
      color: "text-primary",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Recent Activity</CardTitle>
        <CardDescription>Your latest achievements and progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4 p-3 rounded-xl bg-card/50 border">
              <div className={`w-10 h-10 rounded-full bg-background border-2 flex items-center justify-center`}>
                <activity.icon className={`w-5 h-5 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{activity.title}</p>
                <p className="text-xs text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
              </div>
              <Badge variant="outline" className="text-xs">
                {activity.type}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
