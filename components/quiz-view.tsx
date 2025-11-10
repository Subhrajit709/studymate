"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react"

interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation?: string
}

export function QuizView({ quiz }: { quiz: QuizQuestion[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const current = quiz[currentIndex]
  const isCorrect = selected === current.correct

  const handleAnswer = (optionIndex: number) => {
    if (answered) return
    setSelected(optionIndex)
    setAnswered(true)
    if (optionIndex === current.correct) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < quiz.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setCompleted(true)
    }
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setSelected(null)
    setAnswered(false)
    setScore(0)
    setCompleted(false)
  }

  if (completed) {
    const percentage = Math.round((score / quiz.length) * 100)
    return (
      <Card className="p-8 text-center bg-card text-card-foreground">
        <div className="mb-6">
          <div className="text-6xl font-bold text-primary mb-2">{percentage}%</div>
          <p className="text-2xl font-semibold">
            You scored {score} out of {quiz.length}
          </p>
        </div>
        <p className="text-muted-foreground mb-8">
          {percentage >= 80
            ? "Excellent work! You have a strong grasp of the material."
            : percentage >= 60
              ? "Good effort! Review the material and try again."
              : "Keep studying! Review the key concepts and retake the quiz."}
        </p>
        <Button onClick={handleReset} className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <RotateCcw className="w-4 h-4 mr-2" />
          Retake Quiz
        </Button>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            Question {currentIndex + 1} of {quiz.length}
          </p>
          <div className="w-64 h-2 bg-muted rounded-full mt-2">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / quiz.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Score</p>
          <p className="text-2xl font-bold text-primary">
            {score}/{quiz.length}
          </p>
        </div>
      </div>

      <Card className="p-8 bg-card text-card-foreground">
        <h3 className="text-xl font-semibold mb-6">{current.question}</h3>

        <div className="space-y-3 mb-8">
          {current.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={answered}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                selected === idx
                  ? isCorrect
                    ? "border-green-500 bg-green-50 dark:bg-green-950"
                    : "border-red-500 bg-red-50 dark:bg-red-950"
                  : answered && idx === current.correct
                    ? "border-green-500 bg-green-50 dark:bg-green-950"
                    : "border-border hover:border-primary dark:hover:border-primary cursor-pointer"
              } ${answered ? "cursor-default" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-medium ${
                    selected === idx
                      ? isCorrect
                        ? "text-green-900 dark:text-green-100"
                        : "text-red-900 dark:text-red-100"
                      : answered && idx === current.correct
                        ? "text-green-900 dark:text-green-100"
                        : "text-foreground"
                  }`}
                >
                  {option}
                </span>
                {selected === idx &&
                  (isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  ))}
                {answered && idx === current.correct && selected !== idx && (
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                )}
              </div>
            </button>
          ))}
        </div>

        {answered && current.explanation && (
          <Card className="p-4 bg-muted mb-6 text-muted-foreground">
            <p className="text-sm">
              <span className="font-semibold">Explanation: </span>
              {current.explanation}
            </p>
          </Card>
        )}

        <Button
          onClick={handleNext}
          disabled={!answered}
          className="w-full border-2 border-primary bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 disabled:border-muted font-medium transition-all"
        >
          {currentIndex === quiz.length - 1 ? "See Results" : "Next Question"}
        </Button>
      </Card>
    </div>
  )
}
