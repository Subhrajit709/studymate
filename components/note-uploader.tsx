"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Upload, Loader2, FileText, Type } from "lucide-react"

interface UploadState {
  title: string
  content: string
  isProcessing: boolean
  error: string | null
  inputMethod: "text" | "file"
}

export function NoteUploader({ onBack }: { onBack: () => void }) {
  const [state, setState] = useState<UploadState>({
    title: "",
    content: "",
    isProcessing: false,
    error: null,
    inputMethod: "text",
  })

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const text = await file.text()
      setState((prev) => ({ ...prev, content: text, error: null }))
    } catch (err) {
      setState((prev) => ({
        ...prev,
        error: "Failed to read file. Please try again.",
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!state.title.trim() || !state.content.trim()) {
      setState((prev) => ({
        ...prev,
        error: "Please provide both title and notes",
      }))
      return
    }

    setState((prev) => ({ ...prev, isProcessing: true, error: null }))

    try {
      const sessionId = Date.now().toString()
      const sessionData = {
        id: sessionId,
        title: state.title,
        content: state.content,
        createdAt: new Date().toISOString(),
        summary: null,
        quiz: null,
      }

      // Store the session
      const sessions = JSON.parse(localStorage.getItem("study_sessions") || "[]")
      sessions.push({
        id: sessionId,
        title: state.title,
        createdAt: new Date().toISOString(),
        noteCount: state.content.split("\n").filter((l) => l.trim()).length,
      })
      localStorage.setItem("study_sessions", JSON.stringify(sessions))
      localStorage.setItem(`session_${sessionId}`, JSON.stringify(sessionData))

      // Trigger AI processing
      await fetch("/api/process-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, content: state.content }),
      })

      onBack()
    } catch (err) {
      setState((prev) => ({
        ...prev,
        error: "Failed to process notes. Please try again.",
      }))
    } finally {
      setState((prev) => ({ ...prev, isProcessing: false }))
    }
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </button>

      <Card className="p-8 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Upload Your Notes</h2>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setState((prev) => ({ ...prev, inputMethod: "text" }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              state.inputMethod === "text"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            <Type className="w-4 h-4" />
            Paste Text
          </button>
          <button
            onClick={() => setState((prev) => ({ ...prev, inputMethod: "file" }))}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              state.inputMethod === "file"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            <FileText className="w-4 h-4" />
            Upload File
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Session Title</label>
            <input
              type="text"
              value={state.title}
              onChange={(e) => setState((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Biology Chapter 5 - Photosynthesis"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {state.inputMethod === "text" ? (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Notes Content</label>
              <textarea
                value={state.content}
                onChange={(e) => setState((prev) => ({ ...prev, content: e.target.value }))}
                placeholder="Paste your class notes here... You can include bullet points, paragraphs, or any format."
                rows={12}
                className="w-full px-4 py-3 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{state.content.length} characters</p>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Upload File</label>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                <FileText className="w-8 h-8 text-slate-400 dark:text-slate-600 mx-auto mb-3" />
                <input
                  type="file"
                  accept=".txt,.md,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">TXT, MD, or PDF files</p>
                </label>
              </div>
              {state.content && (
                <p className="text-sm text-green-600 dark:text-green-400 mt-3">
                  ✓ File loaded ({state.content.length} characters)
                </p>
              )}
            </div>
          )}

          {state.error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-700 dark:text-red-400 text-sm">{state.error}</p>
            </div>
          )}

          <div className="flex gap-4">
            <Button
              type="button"
              onClick={onBack}
              variant="outline"
              className="flex-1 bg-transparent dark:bg-slate-800 dark:border-slate-700 dark:text-white dark:hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={state.isProcessing}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg disabled:opacity-50"
            >
              {state.isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Create Study Session
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
