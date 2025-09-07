"use client"

import { ProtectedRoute } from "@/components/auth/protected-route"
import { UserProfile } from "@/components/auth/user-profile"
import { ChallengeGrid } from "@/components/dashboard/challenge-grid"
import { QuickStats } from "@/components/dashboard/quick-stats"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { FeaturedChallenge } from "@/components/dashboard/featured-challenge"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Left Sidebar - User Profile */}
            <div className="lg:col-span-1">
              <UserProfile />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Quick Stats */}
              <QuickStats />

              {/* Featured Challenge */}
              <FeaturedChallenge />

              {/* Challenge Grid */}
              <ChallengeGrid />

              {/* Recent Activity */}
              <RecentActivity />
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="fixed top-20 left-10 w-20 h-20 bg-primary/5 rounded-full animate-bounce pointer-events-none" />
        <div className="fixed top-40 right-20 w-16 h-16 bg-secondary/5 rounded-full animate-pulse pointer-events-none" />
        <div className="fixed bottom-20 left-1/4 w-12 h-12 bg-accent/5 rounded-full animate-bounce delay-300 pointer-events-none" />
      </div>
    </ProtectedRoute>
  )
}
