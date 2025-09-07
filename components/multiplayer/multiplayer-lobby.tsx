"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { MultiplayerService, type MultiplayerRoom } from "@/lib/multiplayer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Plus, Gamepad2, Code, Clock, Trophy } from "lucide-react"
import { useRouter } from "next/navigation"

const challenges = [
  { id: "hello-world", title: "Hello World", difficulty: "Beginner" },
  { id: "color-mixer", title: "Color Mixer", difficulty: "Beginner" },
  { id: "robot-maze", title: "Robot Maze", difficulty: "Beginner" },
]

export function MultiplayerLobby() {
  const [rooms, setRooms] = useState<MultiplayerRoom[]>([])
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [roomName, setRoomName] = useState("")
  const [selectedChallenge, setSelectedChallenge] = useState("")
  const [roomType, setRoomType] = useState<"battle" | "collaborative">("battle")
  const [loading, setLoading] = useState(false)
  const { userProfile } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = MultiplayerService.subscribeToRooms(setRooms)
    return unsubscribe
  }, [])

  const handleCreateRoom = async () => {
    if (!userProfile || !roomName || !selectedChallenge) return

    setLoading(true)
    try {
      const challenge = challenges.find((c) => c.id === selectedChallenge)
      const roomId = await MultiplayerService.createRoom(
        userProfile.uid,
        userProfile.displayName,
        roomName,
        selectedChallenge,
        challenge?.title || "",
        roomType,
      )

      router.push(`/multiplayer/room/${roomId}`)
    } catch (error) {
      console.error("Failed to create room:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleJoinRoom = async (room: MultiplayerRoom) => {
    if (!userProfile) return

    try {
      await MultiplayerService.joinRoom(room.id, {
        uid: userProfile.uid,
        displayName: userProfile.displayName,
        level: userProfile.level,
        isReady: false,
      })

      router.push(`/multiplayer/room/${room.id}`)
    } catch (error) {
      console.error("Failed to join room:", error)
    }
  }

  const getRoomTypeIcon = (type: string) => {
    return type === "battle" ? Trophy : Code
  }

  const getRoomTypeColor = (type: string) => {
    return type === "battle" ? "text-accent" : "text-secondary"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Multiplayer Lobby</h2>
          <p className="text-muted-foreground">Join friends for coding battles and collaborative sessions</p>
        </div>

        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Create Room
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create Multiplayer Room</DialogTitle>
              <DialogDescription>Set up a new room for coding with friends</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="roomName">Room Name</Label>
                <Input
                  id="roomName"
                  placeholder="My Awesome Room"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  className="rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="challenge">Challenge</Label>
                <Select value={selectedChallenge} onValueChange={setSelectedChallenge}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select a challenge" />
                  </SelectTrigger>
                  <SelectContent>
                    {challenges.map((challenge) => (
                      <SelectItem key={challenge.id} value={challenge.id}>
                        {challenge.title} ({challenge.difficulty})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="type">Room Type</Label>
                <Select value={roomType} onValueChange={(value: "battle" | "collaborative") => setRoomType(value)}>
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="battle">Coding Battle</SelectItem>
                    <SelectItem value="collaborative">Collaborative Session</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleCreateRoom}
                disabled={loading || !roomName || !selectedChallenge}
                className="w-full rounded-xl"
              >
                {loading ? "Creating..." : "Create Room"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Rooms */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rooms.length === 0 ? (
          <Card className="md:col-span-2 lg:col-span-3">
            <CardContent className="p-8 text-center">
              <Gamepad2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Active Rooms</h3>
              <p className="text-muted-foreground mb-4">Be the first to create a multiplayer room!</p>
              <Button onClick={() => setShowCreateDialog(true)} className="rounded-xl">
                <Plus className="w-4 h-4 mr-2" />
                Create Room
              </Button>
            </CardContent>
          </Card>
        ) : (
          rooms.map((room) => {
            const RoomIcon = getRoomTypeIcon(room.type)
            return (
              <Card key={room.id} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className={getRoomTypeColor(room.type)}>
                      <RoomIcon className="w-3 h-3 mr-1" />
                      {room.type === "battle" ? "Battle" : "Collaborative"}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="w-3 h-3" />
                      {room.players.length}/{room.maxPlayers}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{room.name}</CardTitle>
                  <CardDescription className="text-sm">Challenge: {room.challengeTitle}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-muted-foreground">Host: {room.hostName}</div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {new Date(room.createdAt?.toDate()).toLocaleTimeString()}
                    </div>
                  </div>

                  <Button
                    onClick={() => handleJoinRoom(room)}
                    className="w-full rounded-xl"
                    disabled={room.players.length >= room.maxPlayers}
                  >
                    {room.players.length >= room.maxPlayers ? "Room Full" : "Join Room"}
                  </Button>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}
