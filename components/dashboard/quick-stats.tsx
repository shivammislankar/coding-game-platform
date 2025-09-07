"use client"

import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Target, Flame, Clock } from "lucide-react"

export function QuickStats() {
  const { userProfile } = useAuth()

  if (!userProfile) return null

  const stats = [
    {
      title: "Challenges Completed",
      value: userProfile.completedChallenges.length.toString(),
      icon: Target,
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      title: "Current Streak",
      value: userProfile.currentStreak ? `${userProfile.currentStreak} days` : "0 days",
      icon: Flame,
      color: "text-secondary",
      bgColor: "bg-secondary/20",
    },
    {
      title: "Total Badges",
      value: userProfile.badges.length.toString(),
      icon: Trophy,
      color: "text-accent",
      bgColor: "bg-accent/20",
    },
    {
      title: "Time Coding",
      value: userProfile.totalCodingTime ? `${Math.round(userProfile.totalCodingTime / 60)}h` : "0h",
      icon: Clock,
      color: "text-chart-4",
      bgColor: "bg-chart-4/20",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card key={index} className="border-2 hover:border-primary/30 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.title}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
