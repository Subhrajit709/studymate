"use client"

import { Card } from "@/components/ui/card"
import { X } from "lucide-react"

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-40 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h2>
          </div>

          <div className="space-y-4">
            <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">About</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">AI Study Partner v1.0</p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Learn smarter with AI-powered summaries and quizzes
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
