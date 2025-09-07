"use client"

import { useParams } from "next/navigation"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { MultiplayerRoom } from "@/components/multiplayer/multiplayer-room"

export default function MultiplayerRoomPage() {
  const params = useParams()
  const roomId = params.id as string

  return (
    <ProtectedRoute>
      <MultiplayerRoom roomId={roomId} />
    </ProtectedRoute>
  )
}
