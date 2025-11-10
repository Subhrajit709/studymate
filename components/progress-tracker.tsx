"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, BookOpen, Award, Target } from "lucide-react"

interface ProgressStats {
  totalSessions: number
  totalQuizzesTaken: number
  weeklyActive: number
  averageScore: number
}

export function ProgressTracker() {
  const [stats, setStats] = useState<ProgressStats>({
    totalSessions: 0,
    totalQuizzesTaken: 0,
    weeklyActive: 0,
    averageScore: 0,
  })

  useEffect(() => {
    const calculateStats = () => {
      const sessions = JSON.parse(localStorage.getItem("study_sessions") || "[]")
      const scores = JSON.parse(localStorage.getItem("quiz_scores") || "[]")

      const now = new Date()
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

      const weeklyActive = sessions.filter((s: any) => new Date(s.createdAt) > weekAgo).length

      const avgScore =
        scores.length > 0 ? Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length) : 0

      setStats({
        totalSessions: sessions.length,
        totalQuizzesTaken: scores.length,
        weeklyActive,
        averageScore: avgScore,
      })
    }

    calculateStats()
  }, [])

  const statCards = [
    {
      icon: BookOpen,
      label: "Study Sessions",
      value: stats.totalSessions,
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Award,
      label: "Quizzes Completed",
      value: stats.totalQuizzesTaken,
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: TrendingUp,
      label: "This Week",
      value: stats.weeklyActive,
      color: "from-green-500 to-green-600",
    },
    {
      icon: Target,
      label: "Avg Score",
      value: `${stats.averageScore}%`,
      color: "from-orange-500 to-orange-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <Card key={idx} className="p-6 bg-card border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
