"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Play, Clock, Users } from "lucide-react"
import Link from "next/link"

export function FeaturedChallenge() {
  return (
    <Card className="border-2 border-accent/30 bg-gradient-to-r from-accent/5 to-primary/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="w-fit">
            <Star className="w-3 h-3 mr-1" />
            Featured Challenge
          </Badge>
          <Badge variant="outline">Beginner</Badge>
        </div>
        <CardTitle className="text-2xl">Robot Maze Adventure</CardTitle>
        <CardDescription className="text-base">
          Help Robo navigate through a colorful maze using simple commands! Learn basic programming concepts like loops
          and conditions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            15-20 min
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            1,234 completed
          </div>
        </div>

        <div className="flex gap-3">
          <Link href="/challenges/robot-maze" className="flex-1">
            <Button className="w-full rounded-xl">
              <Play className="w-4 h-4 mr-2" />
              Start Challenge
            </Button>
          </Link>
          <Button variant="outline" className="rounded-xl bg-transparent">
            Preview
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
