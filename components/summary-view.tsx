"use client"

import { Card } from "@/components/ui/card"
import { Lightbulb } from "lucide-react"

export function SummaryView({ summary }: { summary: string }) {
  const sections = summary.split("\n\n").filter((s) => s.trim())

  return (
    <div className="space-y-4">
      <Card className="p-6 bg-primary/10 border-primary/20 text-foreground">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-foreground">Key Points Summary</h3>
            <p className="text-sm text-muted-foreground mt-1">
              AI-generated summary of your notes. Review these key concepts before taking the quiz.
            </p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {sections.map((section, idx) => (
          <Card key={idx} className="p-6 bg-card text-card-foreground border-border">
            <div className="space-y-2">
              {section.split("\n").map((line, lineIdx) => {
                if (line.startsWith("##")) {
                  return (
                    <h3 key={lineIdx} className="text-lg font-bold text-foreground mt-4 mb-2">
                      {line.replace(/^##\s*/, "")}
                    </h3>
                  )
                }
                if (line.startsWith("- **") && line.includes(":**")) {
                  const parts = line.split(":**")
                  return (
                    <p key={lineIdx} className="ml-2 my-2">
                      <strong className="text-primary">{parts[0].replace(/^-\s*\*\*/, "")}</strong>
                      <span className="text-card-foreground">: {parts.slice(1).join(":")}</span>
                    </p>
                  )
                }
                if (line.startsWith("•") || line.startsWith("-")) {
                  const cleanedLine = line.replace(/^[•-]\s*/, "").replace(/\.{3}$/, "")
                  return (
                    <p key={lineIdx} className="ml-4 my-2 text-card-foreground">
                      • {cleanedLine}
                    </p>
                  )
                }
                return (
                  <p key={lineIdx} className="my-2 text-card-foreground">
                    {line}
                  </p>
                )
              })}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
