import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  getDoc,
} from "firebase/firestore"
import { db } from "./firebase"

export interface MultiplayerRoom {
  id: string
  name: string
  hostId: string
  hostName: string
  players: Player[]
  maxPlayers: number
  status: "waiting" | "in-progress" | "finished"
  challengeId: string
  challengeTitle: string
  createdAt: any
  startedAt?: any
  finishedAt?: any
  winner?: string
  type: "battle" | "collaborative"
}

export interface Player {
  uid: string
  displayName: string
  level: number
  isReady: boolean
  code?: string
  completedAt?: any
  score?: number
}

export interface CodeBattle {
  roomId: string
  players: Player[]
  challenge: {
    id: string
    title: string
    description: string
    initialCode: string
    expectedOutput: string
    timeLimit: number // in seconds
  }
  timeRemaining: number
  status: "waiting" | "countdown" | "active" | "finished"
  results?: BattleResult[]
}

export interface BattleResult {
  playerId: string
  playerName: string
  completedAt: any
  executionTime: number
  isCorrect: boolean
  score: number
}

export class MultiplayerService {
  // Create a new multiplayer room
  static async createRoom(
    hostId: string,
    hostName: string,
    roomName: string,
    challengeId: string,
    challengeTitle: string,
    type: "battle" | "collaborative" = "battle",
    maxPlayers = 4,
  ): Promise<string> {
    const roomData: Omit<MultiplayerRoom, "id"> = {
      name: roomName,
      hostId,
      hostName,
      players: [
        {
          uid: hostId,
          displayName: hostName,
          level: 1, // This should come from user profile
          isReady: false,
        },
      ],
      maxPlayers,
      status: "waiting",
      challengeId,
      challengeTitle,
      createdAt: serverTimestamp(),
      type,
    }

    const docRef = await addDoc(collection(db, "multiplayer_rooms"), roomData)
    return docRef.id
  }

  // Join an existing room
  static async joinRoom(roomId: string, player: Player): Promise<void> {
    const roomRef = doc(db, "multiplayer_rooms", roomId)
    const roomDoc = await getDoc(roomRef)

    if (!roomDoc.exists()) {
      throw new Error("Room not found")
    }

    const roomData = roomDoc.data() as MultiplayerRoom

    if (roomData.players.length >= roomData.maxPlayers) {
      throw new Error("Room is full")
    }

    if (roomData.status !== "waiting") {
      throw new Error("Game already in progress")
    }

    const updatedPlayers = [...roomData.players, player]
    await updateDoc(roomRef, { players: updatedPlayers })
  }

  // Leave a room
  static async leaveRoom(roomId: string, playerId: string): Promise<void> {
    const roomRef = doc(db, "multiplayer_rooms", roomId)
    const roomDoc = await getDoc(roomRef)

    if (!roomDoc.exists()) return

    const roomData = roomDoc.data() as MultiplayerRoom
    const updatedPlayers = roomData.players.filter((p) => p.uid !== playerId)

    if (updatedPlayers.length === 0) {
      // Delete room if empty
      await deleteDoc(roomRef)
    } else if (roomData.hostId === playerId && updatedPlayers.length > 0) {
      // Transfer host to another player
      await updateDoc(roomRef, {
        players: updatedPlayers,
        hostId: updatedPlayers[0].uid,
        hostName: updatedPlayers[0].displayName,
      })
    } else {
      await updateDoc(roomRef, { players: updatedPlayers })
    }
  }

  // Toggle player ready status
  static async toggleReady(roomId: string, playerId: string): Promise<void> {
    const roomRef = doc(db, "multiplayer_rooms", roomId)
    const roomDoc = await getDoc(roomRef)

    if (!roomDoc.exists()) return

    const roomData = roomDoc.data() as MultiplayerRoom
    const updatedPlayers = roomData.players.map((p) => (p.uid === playerId ? { ...p, isReady: !p.isReady } : p))

    await updateDoc(roomRef, { players: updatedPlayers })
  }

  // Start the game
  static async startGame(roomId: string): Promise<void> {
    const roomRef = doc(db, "multiplayer_rooms", roomId)
    await updateDoc(roomRef, {
      status: "in-progress",
      startedAt: serverTimestamp(),
    })
  }

  // Submit code during battle
  static async submitCode(roomId: string, playerId: string, code: string, isCorrect: boolean): Promise<void> {
    const roomRef = doc(db, "multiplayer_rooms", roomId)
    const roomDoc = await getDoc(roomRef)

    if (!roomDoc.exists()) return

    const roomData = roomDoc.data() as MultiplayerRoom
    const updatedPlayers = roomData.players.map((p) =>
      p.uid === playerId
        ? {
            ...p,
            code,
            completedAt: isCorrect ? serverTimestamp() : undefined,
            score: isCorrect ? 100 : 0,
          }
        : p,
    )

    await updateDoc(roomRef, { players: updatedPlayers })

    // Check if all players completed
    const allCompleted = updatedPlayers.every((p) => p.completedAt || p.score === 0)
    if (allCompleted) {
      const winner = updatedPlayers
        .filter((p) => p.score > 0)
        .sort((a, b) => (a.completedAt?.seconds || 0) - (b.completedAt?.seconds || 0))[0]

      await updateDoc(roomRef, {
        status: "finished",
        finishedAt: serverTimestamp(),
        winner: winner?.uid,
      })
    }
  }

  // Get available rooms
  static subscribeToRooms(callback: (rooms: MultiplayerRoom[]) => void) {
    const q = query(
      collection(db, "multiplayer_rooms"),
      where("status", "==", "waiting"),
      orderBy("createdAt", "desc"),
      limit(20),
    )

    return onSnapshot(q, (snapshot) => {
      const rooms = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as MultiplayerRoom[]
      callback(rooms)
    })
  }

  // Subscribe to room updates
  static subscribeToRoom(roomId: string, callback: (room: MultiplayerRoom | null) => void) {
    const roomRef = doc(db, "multiplayer_rooms", roomId)

    return onSnapshot(roomRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() } as MultiplayerRoom)
      } else {
        callback(null)
      }
    })
  }
}
