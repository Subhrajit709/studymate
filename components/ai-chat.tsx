"use client"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Send, MessageCircle } from "lucide-react"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface AIChatProps {
  context: string
}

export function AIChat({ context }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateChatResponse = (userMessage: string, noteContext: string) => {
    const questions = userMessage.toLowerCase()
    const responses: { [key: string]: string } = {
      example:
        "Here's a practical example based on the material: Consider applying this concept in real-world scenarios to deepen your understanding.",
      explain:
        "Key explanation: This concept relates to the fundamental principles discussed in your notes. Understanding this helps build a stronger foundation.",
      diagram:
        "While I can't generate visual diagrams, I recommend creating a flowchart showing the relationships between key concepts from your notes.",
      clarify:
        "To clarify: The main idea is that concepts work together to form a cohesive understanding. Review the key concepts section for more details.",
      definition:
        "Definition: This refers to an important concept in your material. Check the key concepts section for detailed explanations.",
    }

    for (const [key, response] of Object.entries(responses)) {
      if (questions.includes(key)) {
        return response
      }
    }

    return "Based on your notes: I can help explain concepts, provide examples, or clarify topics from your material. What would you like to know more about?"
  }

  const handleSendMessage = () => {
    if (!input.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const assistantResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateChatResponse(input, context),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantResponse])
      setIsLoading(false)
    }, 500)
  }

  return (
    <Card className="flex flex-col h-full bg-card border-border">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <MessageCircle className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Ask Follow-up Questions</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <MessageCircle className="w-12 h-12 text-muted-foreground/30 mb-2" />
            <p className="text-sm text-muted-foreground">Ask questions about your notes</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-muted text-muted-foreground rounded-bl-none"
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-muted text-muted-foreground px-4 py-2 rounded-lg rounded-bl-none">
              <p className="text-sm">Thinking...</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Ask about examples, explanations..."
          className="flex-1 px-3 py-2 rounded-lg bg-input border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Button onClick={handleSendMessage} size="sm" className="bg-primary text-primary-foreground">
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}
