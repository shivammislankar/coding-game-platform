"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import {
  type User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth"
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore"
import { auth, db } from "@/lib/firebase"

interface UserProfile {
  uid: string
  email: string
  displayName: string
  level: number
  xp: number
  badges: string[]
  createdAt: Date
  completedChallenges: string[]
  currentStreak: number
  longestStreak: number
  totalCodingTime: number // in minutes
  lastActiveDate: string
}

interface AuthContextType {
  user: User | null
  userProfile: UserProfile | null
  loading: boolean
  signUp: (email: string, password: string, displayName: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  awardXP: (amount: number) => Promise<void>
  awardBadge: (badgeId: string) => Promise<void>
  completeChallenge: (challengeId: string, xpReward: number) => Promise<void>
  updateCodingTime: (minutes: number) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user)

      if (user) {
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, "users", user.uid))
        if (userDoc.exists()) {
          setUserProfile(userDoc.data() as UserProfile)
        }
      } else {
        setUserProfile(null)
      }

      setLoading(false)
    })

    return unsubscribe
  }, [])

  const signUp = async (email: string, password: string, displayName: string) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password)

    // Update user profile
    await updateProfile(user, { displayName })

    // Create user document in Firestore
    const userProfile: UserProfile = {
      uid: user.uid,
      email: user.email!,
      displayName,
      level: 1,
      xp: 0,
      badges: [],
      createdAt: new Date(),
      completedChallenges: [],
      currentStreak: 0,
      longestStreak: 0,
      totalCodingTime: 0,
      lastActiveDate: new Date().toISOString().split("T")[0],
    }

    await setDoc(doc(db, "users", user.uid), userProfile)
    setUserProfile(userProfile)
  }

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password)
  }

  const logout = async () => {
    await signOut(auth)
  }

  const awardXP = async (amount: number) => {
    if (!user || !userProfile) return

    const newXP = userProfile.xp + amount
    const newLevel = Math.floor(newXP / 100) + 1
    const leveledUp = newLevel > userProfile.level

    const updatedProfile = {
      ...userProfile,
      xp: newXP,
      level: newLevel,
    }

    await updateDoc(doc(db, "users", user.uid), {
      xp: newXP,
      level: newLevel,
    })

    setUserProfile(updatedProfile)

    // Award level-up badge if leveled up
    if (leveledUp) {
      await awardBadge(`level-${newLevel}`)
    }
  }

  const awardBadge = async (badgeId: string) => {
    if (!user || !userProfile || userProfile.badges.includes(badgeId)) return

    const newBadges = [...userProfile.badges, badgeId]
    const updatedProfile = {
      ...userProfile,
      badges: newBadges,
    }

    await updateDoc(doc(db, "users", user.uid), {
      badges: newBadges,
    })

    setUserProfile(updatedProfile)
  }

  const completeChallenge = async (challengeId: string, xpReward: number) => {
    if (!user || !userProfile || userProfile.completedChallenges.includes(challengeId)) return

    const today = new Date().toISOString().split("T")[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0]

    // Update streak
    let newCurrentStreak = userProfile.currentStreak
    if (userProfile.lastActiveDate === yesterday) {
      newCurrentStreak += 1
    } else if (userProfile.lastActiveDate !== today) {
      newCurrentStreak = 1
    }

    const newLongestStreak = Math.max(userProfile.longestStreak, newCurrentStreak)
    const newCompletedChallenges = [...userProfile.completedChallenges, challengeId]

    const updatedProfile = {
      ...userProfile,
      completedChallenges: newCompletedChallenges,
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak,
      lastActiveDate: today,
    }

    await updateDoc(doc(db, "users", user.uid), {
      completedChallenges: newCompletedChallenges,
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak,
      lastActiveDate: today,
    })

    setUserProfile(updatedProfile)

    // Award XP
    await awardXP(xpReward)

    // Check for milestone badges
    if (newCompletedChallenges.length === 1) {
      await awardBadge("first-challenge")
    } else if (newCompletedChallenges.length === 5) {
      await awardBadge("challenge-master")
    } else if (newCompletedChallenges.length === 10) {
      await awardBadge("coding-hero")
    }

    if (newCurrentStreak === 3) {
      await awardBadge("streak-starter")
    } else if (newCurrentStreak === 7) {
      await awardBadge("week-warrior")
    }
  }

  const updateCodingTime = async (minutes: number) => {
    if (!user || !userProfile) return

    const newTotalTime = userProfile.totalCodingTime + minutes
    const updatedProfile = {
      ...userProfile,
      totalCodingTime: newTotalTime,
    }

    await updateDoc(doc(db, "users", user.uid), {
      totalCodingTime: newTotalTime,
    })

    setUserProfile(updatedProfile)

    // Award time-based badges
    if (newTotalTime >= 60 && !userProfile.badges.includes("hour-coder")) {
      await awardBadge("hour-coder")
    } else if (newTotalTime >= 300 && !userProfile.badges.includes("dedicated-learner")) {
      await awardBadge("dedicated-learner")
    }
  }

  const value: AuthContextType = {
    user,
    userProfile,
    loading,
    signUp,
    signIn,
    logout,
    awardXP,
    awardBadge,
    completeChallenge,
    updateCodingTime,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
