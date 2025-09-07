"use client"

import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { CodeEditor } from "@/components/code-editor/code-editor"
import { AchievementCelebration } from "@/components/rewards/achievement-celebration"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Trophy, Star, Clock } from "lucide-react"
import Link from "next/link"

interface Challenge {
  id: string
  title: string
  description: string
  instructions: string
  initialCode: string
  expectedOutput: string
  hint: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  xpReward: number
  language: "javascript" | "python"
  estimatedTime: string
}

// Mock challenge data - in a real app, this would come from a database
const challenges: Record<string, Challenge> = {
  "hello-world": {
    id: "hello-world",
    title: "Hello, World!",
    description: "Learn how to display messages in programming",
    instructions:
      'Write code that displays "Hello, World!" to the screen. This is your first step into the world of programming!',
    initialCode: "// Write your code here\n// Use console.log() to display text\n",
    expectedOutput: "Hello, World!",
    hint: 'Use console.log("Hello, World!") to display the message',
    difficulty: "Beginner",
    xpReward: 50,
    language: "javascript",
    estimatedTime: "5 min",
  },
  "color-mixer": {
    id: "color-mixer",
    title: "Color Mixer Magic",
    description: "Mix colors using code and create beautiful patterns",
    instructions: 'Create a program that mixes two colors. Display the result of mixing "red" and "blue".',
    initialCode: '// Mix two colors together\nlet color1 = "red";\nlet color2 = "blue";\n// Your code here\n',
    expectedOutput: "red + blue = purple",
    hint: "Use console.log() to display the color mixing result",
    difficulty: "Beginner",
    xpReward: 75,
    language: "javascript",
    estimatedTime: "10 min",
  },
  "robot-maze": {
    id: "robot-maze",
    title: "Robot Maze Adventure",
    description: "Help Robo navigate through a colorful maze",
    instructions:
      "Program the robot to move through the maze. Use the commands: moveForward(), turnLeft(), turnRight()",
    initialCode:
      "// Help the robot navigate the maze\n// Available commands: moveForward(), turnLeft(), turnRight()\n\nmoveForward();\n// Add more commands here\n",
    expectedOutput: "Robot reached the goal!",
    hint: "The robot needs to move forward, turn right, move forward again, then turn left to reach the goal",
    difficulty: "Beginner",
    xpReward: 100,
    language: "javascript",
    estimatedTime: "15 min",
  },
}

export default function ChallengePage() {
  const params = useParams()
  const router = useRouter()
  const challengeId = params.id as string
  const [completed, setCompleted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showCelebration, setShowCelebration] = useState(false)
  const [celebrationData, setCelebrationData] = useState<{
    badgeId?: string
    xpGained?: number
    levelUp?: boolean
    newLevel?: number
  }>({})

  const { userProfile, completeChallenge } = useAuth()

  const challenge = challenges[challengeId]

  useEffect(() => {
    // Simulate progress tracking
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1, 100))
    }, 100)

    return () => clearInterval(interval)
  }, [])

  if (!challenge) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Challenge Not Found</h2>
              <p className="text-muted-foreground mb-6">The challenge you're looking for doesn't exist.</p>
              <Link href="/dashboard">
                <Button className="rounded-xl">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </ProtectedRoute>
    )
  }

  const handleSuccess = async () => {
    if (!userProfile || completed) return

    const oldLevel = userProfile.level
    setCompleted(true)

    // Complete challenge and award XP
    await completeChallenge(challengeId, challenge.xpReward)

    // Show celebration
    const newLevel = Math.floor((userProfile.xp + challenge.xpReward) / 100) + 1
    const leveledUp = newLevel > oldLevel

    setCelebrationData({
      xpGained: challenge.xpReward,
      levelUp: leveledUp,
      newLevel: leveledUp ? newLevel : undefined,
    })
    setShowCelebration(true)
  }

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

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{challenge.title}</h1>
                {completed && <Trophy className="w-8 h-8 text-accent" />}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Badge className={getDifficultyColor(challenge.difficulty)}>{challenge.difficulty}</Badge>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {challenge.estimatedTime}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {challenge.xpReward} XP
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Challenge Progress</span>
                <span className="text-sm text-muted-foreground">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card className="mb-6 border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{challenge.instructions}</p>
            </CardContent>
          </Card>

          {/* Code Editor */}
          <CodeEditor
            initialCode={challenge.initialCode}
            language={challenge.language}
            expectedOutput={challenge.expectedOutput}
            onSuccess={handleSuccess}
            challenge={{
              title: challenge.title,
              description: challenge.description,
              hint: challenge.hint,
            }}
          />

          {/* Success Message */}
          {completed && (
            <Card className="mt-6 border-2 border-primary bg-primary/5">
              <CardContent className="p-6 text-center">
                <Trophy className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Challenge Completed!</h3>
                <p className="text-muted-foreground mb-4">
                  Congratulations! You've earned {challenge.xpReward} XP points.
                </p>
                <div className="flex gap-3 justify-center">
                  <Link href="/dashboard">
                    <Button className="rounded-xl">Back to Dashboard</Button>
                  </Link>
                  <Link href="/profile">
                    <Button variant="outline" className="rounded-xl bg-transparent">
                      View Profile
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Animated Background Elements */}
        <div className="fixed top-20 left-10 w-20 h-20 bg-primary/5 rounded-full animate-bounce pointer-events-none" />
        <div className="fixed top-40 right-20 w-16 h-16 bg-secondary/5 rounded-full animate-pulse pointer-events-none" />
        <div className="fixed bottom-20 left-1/4 w-12 h-12 bg-accent/5 rounded-full animate-bounce delay-300 pointer-events-none" />

        {/* Achievement Celebration */}
        <AchievementCelebration
          badgeId={celebrationData.badgeId || null}
          xpGained={celebrationData.xpGained}
          levelUp={celebrationData.levelUp}
          newLevel={celebrationData.newLevel}
          onClose={() => setShowCelebration(false)}
        />
      </div>
    </ProtectedRoute>
  )
}
