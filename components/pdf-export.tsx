"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface PDFExportProps {
  title: string
  summary?: string
  quiz?: any[]
}

export function PDFExport({ title, summary, quiz }: PDFExportProps) {
  const generatePDF = (type: "summary" | "quiz" | "all") => {
    let content = `${title}\n${"=".repeat(title.length)}\n\n`

    if ((type === "summary" || type === "all") && summary) {
      content += `SUMMARY\n${"=".repeat(7)}\n${summary}\n\n`
    }

    if ((type === "quiz" || type === "all") && quiz && quiz.length > 0) {
      content += `QUIZ\n${"=".repeat(4)}\n`
      quiz.forEach((q, idx) => {
        content += `\nQuestion ${idx + 1}: ${q.question}\n`
        q.options.forEach((opt: string, optIdx: number) => {
          const marker = optIdx === q.correct ? "[✓]" : "[ ]"
          content += `${marker} ${opt}\n`
        })
        content += `Explanation: ${q.explanation}\n`
      })
    }

    const blob = new Blob([content], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${title.replace(/\s+/g, "_")}_${type}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {summary && (
        <Button
          onClick={() => generatePDF("summary")}
          variant="outline"
          size="sm"
          className="border-border hover:border-primary gap-2"
        >
          <Download className="w-4 h-4" />
          Summary
        </Button>
      )}
      {quiz && quiz.length > 0 && (
        <Button
          onClick={() => generatePDF("quiz")}
          variant="outline"
          size="sm"
          className="border-border hover:border-primary gap-2"
        >
          <Download className="w-4 h-4" />
          Quiz
        </Button>
      )}
      {summary && quiz && quiz.length > 0 && (
        <Button
          onClick={() => generatePDF("all")}
          variant="outline"
          size="sm"
          className="border-border hover:border-primary gap-2"
        >
          <Download className="w-4 h-4" />
          All
        </Button>
      )}
    </div>
  )
}
