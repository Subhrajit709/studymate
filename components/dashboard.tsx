"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Plus, Trash2, Sparkles } from "lucide-react"

interface StudySession {
  id: string
  title: string
  createdAt: string
  noteCount: number
}

export function Dashboard({
  onUploadClick,
  onStudyClick,
}: {
  onUploadClick: () => void
  onStudyClick: (id: string) => void
}) {
  const [sessions, setSessions] = useState<StudySession[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadSessions = () => {
      const stored = localStorage.getItem("study_sessions")
      if (stored) {
        setSessions(JSON.parse(stored))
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

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Study Partner
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Upload notes, get AI summaries, and test yourself</p>
        </div>
        <Button
          onClick={onUploadClick}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
          size="lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Session
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-slate-500 dark:text-slate-400">Loading your sessions...</p>
        </div>
      ) : sessions.length === 0 ? (
        <Card className="p-12 text-center border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
          <BookOpen className="w-12 h-12 text-slate-400 dark:text-slate-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-2">No study sessions yet</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Upload your class notes to get started</p>
          <Button
            onClick={onUploadClick}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          >
            Upload Notes
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sessions.map((session) => (
            <Card
              key={session.id}
              className="p-6 hover:shadow-lg dark:hover:shadow-purple-500/20 transition-all duration-300 hover:border-blue-300 dark:hover:border-purple-500 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-white text-lg">{session.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {new Date(session.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(session.id)}
                  className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{session.noteCount} notes</p>
              <Button
                onClick={() => onStudyClick(session.id)}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                Study Now
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
