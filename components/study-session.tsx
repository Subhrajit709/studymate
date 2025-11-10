"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2, BookMarked, HelpCircle } from "lucide-react"
import { SummaryView } from "./summary-view"
import { QuizView } from "./quiz-view"
import { SettingsModal } from "./settings-modal"
import { AIChat } from "./ai-chat"

interface SessionData {
  id: string
  title: string
  content: string
  summary: string | null
  quiz: any[] | null
}

type ViewMode = "loading" | "summary" | "quiz"

export function StudySession({
  sessionId,
  onBack,
}: {
  sessionId: string
  onBack: () => void
}) {
  const [session, setSession] = useState<SessionData | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>("loading")
  const [isGenerating, setIsGenerating] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showChat, setShowChat] = useState(false)

  useEffect(() => {
    const loadSession = async () => {
      const stored = localStorage.getItem(`session_${sessionId}`)
      if (stored) {
        const data = JSON.parse(stored)
        setSession(data)

        if (data.summary && data.quiz) {
          setViewMode("summary")
        } else {
          await generateContent(data)
        }
      }
    }

    loadSession()
  }, [sessionId])

  const generateContent = async (sessionData: SessionData) => {
    setIsGenerating(true)
    try {
      const response = await fetch("/api/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          content: sessionData.content,
        }),
      })

      if (response.ok) {
        const result = await response.json()
        const updated = { ...sessionData, ...result }
        setSession(updated)
        localStorage.setItem(`session_${sessionId}`, JSON.stringify(updated))
        setViewMode("summary")
      }
    } catch (err) {
      console.error("[v0] Failed to generate content:", err)
    } finally {
      setIsGenerating(false)
    }
  }

  if (!session) {
    return (
      <div className="text-center py-12">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary mb-4" />
        <p className="text-muted-foreground">Loading session...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center text-primary hover:text-primary/80 font-medium transition-colors underline"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </button>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-4xl font-bold text-foreground break-words">{session.title}</h1>
        <div className="flex gap-2 flex-wrap">
          <Button
            onClick={() => setViewMode("summary")}
            className={`border-2 font-medium transition-all ${
              viewMode === "summary"
                ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
                : "bg-transparent text-foreground border-border hover:border-primary hover:text-primary"
            }`}
          >
            <BookMarked className="w-4 h-4 mr-2" />
            Summary
          </Button>
          <Button
            onClick={() => setViewMode("quiz")}
            className={`border-2 font-medium transition-all ${
              viewMode === "quiz"
                ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
                : "bg-transparent text-foreground border-border hover:border-primary hover:text-primary"
            }`}
          >
            <HelpCircle className="w-4 h-4 mr-2" />
            Quiz
          </Button>
          <Button
            onClick={() => setShowChat(!showChat)}
            className={`border-2 font-medium transition-all ${
              showChat
                ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
                : "bg-transparent text-foreground border-border hover:border-primary hover:text-primary"
            }`}
          >
            Chat
          </Button>
        </div>
      </div>

      {isGenerating ? (
        <Card className="p-12 text-center bg-card border-border">
          <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary mb-4" />
          <p className="text-muted-foreground">Generating AI summary and quiz...</p>
        </Card>
      ) : viewMode === "summary" && session.summary ? (
        <SummaryView summary={session.summary} />
      ) : viewMode === "quiz" && session.quiz ? (
        <QuizView quiz={session.quiz} />
      ) : (
        <Card className="p-8 text-center bg-card border-border">
          <p className="text-muted-foreground">Content not yet generated</p>
        </Card>
      )}

      {showChat && session && (
        <div className="h-96">
          <AIChat context={session.content} />
        </div>
      )}

      <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </div>
  )
}
