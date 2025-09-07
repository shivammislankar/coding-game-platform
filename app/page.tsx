import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Gamepad2, Trophy, Users, Star } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4 text-lg px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              Learn • Play • Code
            </Badge>
            <h1 className="text-6xl font-bold mb-6 text-balance">
              Welcome to <span className="text-primary">CodeQuest</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              The most fun way for kids to learn coding! Solve puzzles, earn badges, and become a coding hero through
              interactive challenges.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/auth">
              <Button size="lg" className="text-lg px-8 py-4 rounded-xl">
                <Gamepad2 className="w-5 h-5 mr-2" />
                Start Playing
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 rounded-xl bg-transparent">
                <Code className="w-5 h-5 mr-2" />
                View Challenges
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Interactive Coding</CardTitle>
                <CardDescription>
                  Learn programming through fun, visual challenges that make coding feel like a game
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-secondary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Trophy className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle>Earn Rewards</CardTitle>
                <CardDescription>
                  Collect XP, unlock badges, and level up as you master new coding concepts
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <CardTitle>Play Together</CardTitle>
                <CardDescription>
                  Challenge friends in multiplayer coding battles and collaborative projects
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-bounce" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary/10 rounded-full animate-pulse" />
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-accent/10 rounded-full animate-bounce delay-300" />
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Coding Challenges</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">50+</div>
              <div className="text-muted-foreground">Achievement Badges</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">10K+</div>
              <div className="text-muted-foreground">Young Coders</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Learning Fun</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
