"use client"

import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Lock, CheckCircle, Clock, Star } from "lucide-react"
import Link from "next/link"

interface Challenge {
  id: string
  title: string
  description: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  completed: boolean
  locked: boolean
  progress?: number
  xpReward: number
  category: string
}

const challenges: Challenge[] = [
  {
    id: "hello-world",
    title: "Hello, World!",
    description: "Your first step into coding! Learn how to display messages.",
    difficulty: "Beginner",
    duration: "5 min",
    completed: false,
    locked: false,
    xpReward: 50,
    category: "Basics",
  },
  {
    id: "color-mixer",
    title: "Color Mixer Magic",
    description: "Mix colors using code and create beautiful patterns!",
    difficulty: "Beginner",
    duration: "10 min",
    completed: false,
    locked: false,
    xpReward: 75,
    category: "Graphics",
  },
  {
    id: "number-detective",
    title: "Number Detective",
    description: "Solve math puzzles using variables and calculations.",
    difficulty: "Beginner",
    duration: "12 min",
    completed: false,
    locked: false,
    xpReward: 80,
    category: "Math",
  },
  {
    id: "loop-master",
    title: "Loop Master",
    description: "Master the art of repetition with loops and patterns.",
    difficulty: "Intermediate",
    duration: "18 min",
    completed: false,
    locked: false,
    xpReward: 120,
    category: "Logic",
  },
  {
    id: "function-factory",
    title: "Function Factory",
    description: "Build reusable code blocks with functions.",
    difficulty: "Intermediate",
    duration: "25 min",
    completed: false,
    locked: true,
    xpReward: 150,
    category: "Functions",
  },
  {
    id: "array-adventure",
    title: "Array Adventure",
    description: "Organize data with arrays and lists.",
    difficulty: "Advanced",
    duration: "30 min",
    completed: false,
    locked: true,
    xpReward: 200,
    category: "Data",
  },
]

export function ChallengeGrid() {
  const { userProfile } = useAuth()

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-primary/20 text-primary"
      case "Intermediate":
        return "bg-secondary/20 text-secondary"
      case "Advanced":
        return "bg-accent/20 text-accent"
      default:
        return "bg-muted/20 text-muted-foreground"
    }
  }

  const getChallengeStatus = (challengeId: string) => {
    if (!userProfile) return { completed: false, locked: false }

    const completed = userProfile.completedChallenges.includes(challengeId)

    const challengeIndex = challenges.findIndex((c) => c.id === challengeId)
    const locked = challengeIndex > 0 && !userProfile.completedChallenges.includes(challenges[challengeIndex - 1].id)

    return { completed, locked }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Coding Challenges</h2>
        <Button variant="outline" className="rounded-xl bg-transparent">
          View All
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {challenges.map((challenge) => {
          const { completed, locked } = getChallengeStatus(challenge.id)

          return (
            <Card
              key={challenge.id}
              className={`border-2 transition-all hover:scale-105 ${
                completed
                  ? "border-primary/30 bg-primary/5"
                  : locked
                    ? "border-muted/30 opacity-60"
                    : "border-border hover:border-primary/50"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge className={getDifficultyColor(challenge.difficulty)}>{challenge.difficulty}</Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {challenge.duration}
                  </div>
                </div>
                <CardTitle className="text-lg flex items-center gap-2">
                  {challenge.title}
                  {completed && <CheckCircle className="w-5 h-5 text-primary" />}
                  {locked && <Lock className="w-5 h-5 text-muted-foreground" />}
                </CardTitle>
                <CardDescription className="text-sm">{challenge.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className="text-xs">
                    {challenge.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-accent">
                    <Star className="w-3 h-3" />
                    {challenge.xpReward} XP
                  </div>
                </div>

                <Link href={locked ? "#" : `/challenges/${challenge.id}`}>
                  <Button className="w-full rounded-xl" disabled={locked} variant={completed ? "outline" : "default"}>
                    {locked ? (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Locked
                      </>
                    ) : completed ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Completed
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
