"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { MultiplayerService, type MultiplayerRoom } from "@/lib/multiplayer"
import { CodeEditor } from "@/components/code-editor/code-editor"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Users, Crown, CheckCircle, Clock, Play, Trophy, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface MultiplayerRoomProps {
  roomId: string
}

const challenges = {
  "hello-world": {
    id: "hello-world",
    title: "Hello, World!",
    description: "Display a greeting message",
    instructions: 'Write code that displays "Hello, World!" to the screen.',
    initialCode: "// Write your code here\n// Use console.log() to display text\n",
    expectedOutput: "Hello, World!",
    hint: 'Use console.log("Hello, World!") to display the message',
    timeLimit: 300, // 5 minutes
  },
  "color-mixer": {
    id: "color-mixer",
    title: "Color Mixer Magic",
    description: "Mix colors using code",
    instructions: 'Create a program that mixes two colors. Display the result of mixing "red" and "blue".',
    initialCode: '// Mix two colors together\nlet color1 = "red";\nlet color2 = "blue";\n// Your code here\n',
    expectedOutput: "red + blue = purple",
    hint: "Use console.log() to display the color mixing result",
    timeLimit: 600, // 10 minutes
  },
  "robot-maze": {
    id: "robot-maze",
    title: "Robot Maze Adventure",
    description: "Help Robo navigate through a maze",
    instructions: "Program the robot to move through the maze using moveForward(), turnLeft(), turnRight()",
    initialCode: "// Help the robot navigate the maze\nmoveForward();\n// Add more commands here\n",
    expectedOutput: "Robot reached the goal!",
    hint: "The robot needs to move forward, turn right, move forward again, then turn left",
    timeLimit: 900, // 15 minutes
  },
}

export function MultiplayerRoom({ roomId }: MultiplayerRoomProps) {
  const [room, setRoom] = useState<MultiplayerRoom | null>(null)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const { userProfile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = MultiplayerService.subscribeToRoom(roomId, (roomData) => {
      setRoom(roomData)
      if (roomData?.status === "in-progress" && !gameStarted) {
        setGameStarted(true)
        const challenge = challenges[roomData.challengeId as keyof typeof challenges]
        if (challenge) {
          setTimeRemaining(challenge.timeLimit)
        }
      }
    })

    return unsubscribe
  }, [roomId, gameStarted])

  useEffect(() => {
    if (gameStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => Math.max(0, prev - 1))
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gameStarted, timeRemaining])

  const handleLeaveRoom = async () => {
    if (!userProfile) return
    await MultiplayerService.leaveRoom(roomId, userProfile.uid)
    router.push("/multiplayer")
  }

  const handleToggleReady = async () => {
    if (!userProfile) return
    await MultiplayerService.toggleReady(roomId, userProfile.uid)
  }

  const handleStartGame = async () => {
    await MultiplayerService.startGame(roomId)
  }

  const handleCodeSuccess = async () => {
    if (!userProfile || !room) return
    await MultiplayerService.submitCode(roomId, userProfile.uid, "", true)
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Room Not Found</h2>
            <p className="text-muted-foreground mb-6">The multiplayer room you're looking for doesn't exist.</p>
            <Link href="/multiplayer">
              <Button className="rounded-xl">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Lobby
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const challenge = challenges[room.challengeId as keyof typeof challenges]
  const isHost = userProfile?.uid === room.hostId
  const currentPlayer = room.players.find((p) => p.uid === userProfile?.uid)
  const allPlayersReady = room.players.every((p) => p.isReady)
  const canStart = isHost && allPlayersReady && room.players.length >= 2

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{room.name}</h1>
              <Badge variant={room.type === "battle" ? "default" : "secondary"}>
                {room.type === "battle" ? "Battle" : "Collaborative"}
              </Badge>
            </div>
            <p className="text-muted-foreground">Challenge: {room.challengeTitle}</p>
          </div>
          <Button variant="outline" onClick={handleLeaveRoom} className="rounded-xl bg-transparent">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Leave Room
          </Button>
        </div>

        {room.status === "waiting" && (
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Players List */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Players ({room.players.length}/{room.maxPlayers})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {room.players.map((player) => (
                  <div key={player.uid} className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {player.displayName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{player.displayName}</span>
                        {player.uid === room.hostId && <Crown className="w-4 h-4 text-accent" />}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>Level {player.level}</span>
                        {player.isReady && <CheckCircle className="w-3 h-3 text-primary" />}
                      </div>
                    </div>
                    {player.isReady && (
                      <Badge variant="outline" className="text-xs">
                        Ready
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Challenge Info */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Challenge: {challenge?.title}</CardTitle>
                <CardDescription>{challenge?.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{challenge?.instructions}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Time Limit: {challenge ? formatTime(challenge.timeLimit) : "N/A"}
                  </div>
                </div>

                <div className="flex gap-3">
                  {!currentPlayer?.isReady ? (
                    <Button onClick={handleToggleReady} className="rounded-xl">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Ready Up
                    </Button>
                  ) : (
                    <Button variant="outline" onClick={handleToggleReady} className="rounded-xl bg-transparent">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Ready
                    </Button>
                  )}

                  {isHost && (
                    <Button onClick={handleStartGame} disabled={!canStart} variant="secondary" className="rounded-xl">
                      <Play className="w-4 h-4 mr-2" />
                      Start Game
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {room.status === "in-progress" && challenge && (
          <div className="space-y-6">
            {/* Timer */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Time Remaining</span>
                  <span className="text-lg font-bold text-accent">{formatTime(timeRemaining)}</span>
                </div>
                <Progress value={(timeRemaining / challenge.timeLimit) * 100} className="h-2" />
              </CardContent>
            </Card>

            {/* Code Editor */}
            <CodeEditor
              initialCode={challenge.initialCode}
              language="javascript"
              expectedOutput={challenge.expectedOutput}
              onSuccess={handleCodeSuccess}
              challenge={{
                title: challenge.title,
                description: challenge.description,
                hint: challenge.hint,
              }}
            />
          </div>
        )}

        {room.status === "finished" && (
          <Card className="border-2 border-accent">
            <CardContent className="p-8 text-center">
              <Trophy className="w-16 h-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Game Finished!</h2>
              {room.winner && (
                <p className="text-lg mb-4">Winner: {room.players.find((p) => p.uid === room.winner)?.displayName}</p>
              )}
              <div className="flex gap-3 justify-center">
                <Link href="/multiplayer">
                  <Button className="rounded-xl">Back to Lobby</Button>
                </Link>
                <Link href="/dashboard">
                  <Button variant="outline" className="rounded-xl bg-transparent">
                    Dashboard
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
    </div>
  )
}
