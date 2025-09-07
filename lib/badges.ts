export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  color: string
  rarity: "common" | "rare" | "epic" | "legendary"
  category: "progress" | "achievement" | "streak" | "time" | "special"
}

export const BADGES: Record<string, Badge> = {
  "first-challenge": {
    id: "first-challenge",
    name: "First Steps",
    description: "Completed your first coding challenge!",
    icon: "🎯",
    color: "text-primary",
    rarity: "common",
    category: "progress",
  },
  "challenge-master": {
    id: "challenge-master",
    name: "Challenge Master",
    description: "Completed 5 coding challenges",
    icon: "🏆",
    color: "text-secondary",
    rarity: "rare",
    category: "achievement",
  },
  "coding-hero": {
    id: "coding-hero",
    name: "Coding Hero",
    description: "Completed 10 coding challenges",
    icon: "⭐",
    color: "text-accent",
    rarity: "epic",
    category: "achievement",
  },
  "streak-starter": {
    id: "streak-starter",
    name: "Streak Starter",
    description: "Coded for 3 days in a row",
    icon: "🔥",
    color: "text-chart-4",
    rarity: "common",
    category: "streak",
  },
  "week-warrior": {
    id: "week-warrior",
    name: "Week Warrior",
    description: "Coded for 7 days in a row",
    icon: "⚡",
    color: "text-chart-5",
    rarity: "rare",
    category: "streak",
  },
  "hour-coder": {
    id: "hour-coder",
    name: "Hour Coder",
    description: "Spent 1 hour coding",
    icon: "⏰",
    color: "text-primary",
    rarity: "common",
    category: "time",
  },
  "dedicated-learner": {
    id: "dedicated-learner",
    name: "Dedicated Learner",
    description: "Spent 5 hours coding",
    icon: "📚",
    color: "text-secondary",
    rarity: "rare",
    category: "time",
  },
  "level-2": {
    id: "level-2",
    name: "Level Up!",
    description: "Reached Level 2",
    icon: "🌟",
    color: "text-accent",
    rarity: "common",
    category: "progress",
  },
  "level-5": {
    id: "level-5",
    name: "Rising Star",
    description: "Reached Level 5",
    icon: "✨",
    color: "text-accent",
    rarity: "rare",
    category: "progress",
  },
  "level-10": {
    id: "level-10",
    name: "Coding Master",
    description: "Reached Level 10",
    icon: "👑",
    color: "text-accent",
    rarity: "legendary",
    category: "progress",
  },
}

export function getBadge(badgeId: string): Badge | undefined {
  return BADGES[badgeId]
}

export function getBadgesByCategory(category: Badge["category"]): Badge[] {
  return Object.values(BADGES).filter((badge) => badge.category === category)
}

export function getRarityColor(rarity: Badge["rarity"]): string {
  switch (rarity) {
    case "common":
      return "border-primary/30 bg-primary/5"
    case "rare":
      return "border-secondary/30 bg-secondary/5"
    case "epic":
      return "border-accent/30 bg-accent/5"
    case "legendary":
      return "border-chart-4/30 bg-chart-4/5"
    default:
      return "border-muted/30 bg-muted/5"
  }
}
