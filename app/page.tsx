"use client"

import { useState } from "react"
import { Dashboard } from "@/components/dashboard"
import { NoteUploader } from "@/components/note-uploader"
import { StudySession } from "@/components/study-session"
import { ThemeToggle } from "@/components/theme-toggle"
import { AuthMenu } from "@/components/auth-menu"
import { SessionHistory } from "@/components/session-history"
// import { ProgressTracker } from "@/components/progress-tracker"

export default function Home() {
  const [currentView, setCurrentView] = useState<"dashboard" | "upload" | "study" | "history">("dashboard")
  const [activeSession, setActiveSession] = useState<string | null>(null)

  const handleStartStudy = (sessionId: string) => {
    setActiveSession(sessionId)
    setCurrentView("study")
  }

  const handleBackToDashboard = () => {
    setCurrentView("dashboard")
    setActiveSession(null)
  }

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <header className="sticky top-0 z-50 border-b border-border bg-background/60 dark:bg-background/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => {
              setCurrentView("dashboard")
              setActiveSession(null)
            }}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-xl">📚</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Study Partner</h1>
              <p className="text-xs text-muted-foreground">AI Learning Assistant</p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setCurrentView("dashboard")
                setActiveSession(null)
              }}
              className="text-foreground hover:bg-muted px-3 py-2 rounded-lg transition-colors text-sm"
            >
              Home
            </button>
            <button
              onClick={() => setCurrentView("history")}
              className="text-foreground hover:bg-muted px-3 py-2 rounded-lg transition-colors text-sm"
            >
              History
            </button>
            <AuthMenu />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {currentView === "dashboard" && (
          <div className="space-y-8">
            <Dashboard onUploadClick={() => setCurrentView("upload")} onStudyClick={handleStartStudy} />
          </div>
        )}
        {currentView === "history" && <SessionHistory onViewSession={handleStartStudy} />}
        {currentView === "upload" && <NoteUploader onBack={() => setCurrentView("dashboard")} />}
        {currentView === "study" && activeSession && (
          <StudySession sessionId={activeSession} onBack={handleBackToDashboard} />
        )}
      </div>
    </main>
  )
}
