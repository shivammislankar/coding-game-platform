"use client"

import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { LogOut, Trophy, Zap, Star } from "lucide-react"

export function UserProfile() {
  const { user, userProfile, logout } = useAuth()

  if (!user || !userProfile) return null

  const xpToNextLevel = userProfile.level * 100
  const xpProgress = userProfile.xp % 100

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16 border-2 border-primary">
            <AvatarFallback className="bg-primary/20 text-primary text-xl font-bold">
              {userProfile.displayName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-xl">{userProfile.displayName}</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="secondary" className="text-sm">
                <Star className="w-3 h-3 mr-1" />
                Level {userProfile.level}
              </Badge>
              <Badge variant="outline" className="text-sm">
                <Zap className="w-3 h-3 mr-1" />
                {userProfile.xp} XP
              </Badge>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={logout} className="rounded-xl bg-transparent">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Progress to Level {userProfile.level + 1}</span>
              <span>
                {xpProgress}/{xpToNextLevel - (userProfile.level - 1) * 100} XP
              </span>
            </div>
            <Progress value={xpProgress} className="h-2" />
          </div>

          {userProfile.badges.length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2 flex items-center">
                <Trophy className="w-4 h-4 mr-2 text-accent" />
                Badges ({userProfile.badges.length})
              </h4>
              <div className="flex flex-wrap gap-2">
                {userProfile.badges.map((badge, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
