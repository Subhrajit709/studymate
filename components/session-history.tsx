"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, RotateCcw, FileText, Trash2 } from "lucide-react"

interface SessionHistoryEntry {
  id: string
  title: string
  createdAt: string
  noteCount: number
}

interface SessionHistoryProps {
  onViewSession: (id: string) => void
  onRegenerateQuiz?: (id: string) => void
}

export function SessionHistory({ onViewSession, onRegenerateQuiz }: SessionHistoryProps) {
  const [sessions, setSessions] = useState<SessionHistoryEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSessions = () => {
      const stored = localStorage.getItem("study_sessions")
      if (stored) {
        const allSessions = JSON.parse(stored)
        setSessions(
          allSessions.sort(
            (a: SessionHistoryEntry, b: SessionHistoryEntry) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          ),
        )
      }
      setLoading(false)
    }

    loadSessions()
  }, [])

  const handleDelete = (id: string) => {
    const updated = sessions.filter((s) => s.id !== id)
    setSessions(updated)
    localStorage.setItem("study_sessions", JSON.stringify(updated))
    localStorage.removeItem(`session_${id}`)
  }

  if (loading) {
    return <p className="text-muted-foreground text-center py-8">Loading history...</p>
  }

  if (sessions.length === 0) {
    return (
      <Card className="p-8 text-center border-dashed bg-card/50">
        <Clock className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
        <p className="text-muted-foreground">No study sessions yet</p>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <Card
          key={session.id}
          className="p-4 flex items-center justify-between gap-4 bg-card border-border hover:border-primary/50 transition-colors"
        >
          <div className="flex items-center gap-4 flex-1">
            <FileText className="w-5 h-5 text-primary flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate">{session.title}</h3>
              <p className="text-sm text-muted-foreground">{new Date(session.createdAt).toLocaleString()}</p>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button
              onClick={() => onViewSession(session.id)}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Open Summary
            </Button>
            {onRegenerateQuiz && (
              <Button
                onClick={() => onRegenerateQuiz(session.id)}
                size="sm"
                variant="outline"
                className="border-border hover:border-primary"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            )}
            <Button
              onClick={() => handleDelete(session.id)}
              size="sm"
              variant="outline"
              className="border-border hover:border-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  )
}
