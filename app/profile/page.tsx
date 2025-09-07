"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { useAuth } from "@/contexts/auth-context"
import { BadgeShowcase } from "@/components/rewards/badge-showcase"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowLeft, Trophy, Zap, Target, Clock, Flame, Star, Calendar } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const { userProfile } = useAuth()

  if (!userProfile) return null

  const xpToNextLevel = userProfile.level * 100
  const xpProgress = userProfile.xp % 100
  const progressPercentage = (xpProgress / (xpToNextLevel - (userProfile.level - 1) * 100)) * 100

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  const stats = [
    {
      title: "Current Level",
      value: userProfile.level.toString(),
      icon: Star,
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
    {
      title: "Total XP",
      value: userProfile.xp.toString(),
      icon: Zap,
      color: "text-secondary",
      bgColor: "bg-secondary/20",
    },
    {
      title: "Challenges Completed",
      value: userProfile.completedChallenges.length.toString(),
      icon: Target,
      color: "text-accent",
      bgColor: "bg-accent/20",
    },
    {
      title: "Current Streak",
      value: `${userProfile.currentStreak} days`,
      icon: Flame,
      color: "text-chart-4",
      bgColor: "bg-chart-4/20",
    },
    {
      title: "Longest Streak",
      value: `${userProfile.longestStreak} days`,
      icon: Calendar,
      color: "text-chart-5",
      bgColor: "bg-chart-5/20",
    },
    {
      title: "Coding Time",
      value: formatTime(userProfile.totalCodingTime),
      icon: Clock,
      color: "text-primary",
      bgColor: "bg-primary/20",
    },
  ]

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">My Profile</h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="lg:col-span-1 border-2 border-primary/20">
              <CardHeader className="text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary">
                  <AvatarFallback className="bg-primary/20 text-primary text-2xl font-bold">
                    {userProfile.displayName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-2xl">{userProfile.displayName}</CardTitle>
                <CardDescription>{userProfile.email}</CardDescription>

                <div className="flex justify-center gap-2 mt-4">
                  <Badge variant="secondary" className="text-sm">
                    <Star className="w-3 h-3 mr-1" />
                    Level {userProfile.level}
                  </Badge>
                  <Badge variant="outline" className="text-sm">
                    <Trophy className="w-3 h-3 mr-1" />
                    {userProfile.badges.length} Badges
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Progress to Level {userProfile.level + 1}</span>
                      <span>
                        {xpProgress}/{xpToNextLevel - (userProfile.level - 1) * 100} XP
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-3" />
                  </div>

                  <div className="text-center pt-4 border-t">
                    <p className="text-sm text-muted-foreground">
                      Member since {new Date(userProfile.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Statistics</CardTitle>
                  <CardDescription>Your coding journey at a glance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center p-4 rounded-xl bg-card/50 border">
                        <div
                          className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center mx-auto mb-3`}
                        >
                          <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <p className="text-2xl font-bold mb-1">{stat.value}</p>
                        <p className="text-xs text-muted-foreground">{stat.title}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-accent" />
                    Achievements ({userProfile.badges.length})
                  </CardTitle>
                  <CardDescription>Badges you've earned on your coding journey</CardDescription>
                </CardHeader>
                <CardContent>
                  <BadgeShowcase earnedBadges={userProfile.badges} />
                </CardContent>
              </Card>

              {/* All Badges */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Badge Collection</CardTitle>
                  <CardDescription>All available badges - keep coding to unlock them!</CardDescription>
                </CardHeader>
                <CardContent>
                  <BadgeShowcase earnedBadges={userProfile.badges} showAll />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="fixed top-20 left-10 w-20 h-20 bg-primary/5 rounded-full animate-bounce pointer-events-none" />
        <div className="fixed top-40 right-20 w-16 h-16 bg-secondary/5 rounded-full animate-pulse pointer-events-none" />
        <div className="fixed bottom-20 left-1/4 w-12 h-12 bg-accent/5 rounded-full animate-bounce delay-300 pointer-events-none" />
      </div>
    </ProtectedRoute>
  )
}
