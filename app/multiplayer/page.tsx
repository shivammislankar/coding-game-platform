import { ProtectedRoute } from "@/components/auth/protected-route"
import { MultiplayerLobby } from "@/components/multiplayer/multiplayer-lobby"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function MultiplayerPage() {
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
            <h1 className="text-3xl font-bold">Multiplayer</h1>
          </div>

          <MultiplayerLobby />
        </div>

        {/* Animated Background Elements */}
        <div className="fixed top-20 left-10 w-20 h-20 bg-primary/5 rounded-full animate-bounce pointer-events-none" />
        <div className="fixed top-40 right-20 w-16 h-16 bg-secondary/5 rounded-full animate-pulse pointer-events-none" />
        <div className="fixed bottom-20 left-1/4 w-12 h-12 bg-accent/5 rounded-full animate-bounce delay-300 pointer-events-none" />
      </div>
    </ProtectedRoute>
  )
}
