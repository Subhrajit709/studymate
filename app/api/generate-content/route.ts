export async function POST(request: Request) {
  try {
    const { sessionId, content } = await request.json()

    const summary = generateLocalSummary(content)
    const quiz = generateLocalQuiz(content)

    return Response.json({ summary, quiz })
  } catch (error) {
    console.error("[v0] Error generating content:", error)
    return Response.json({ error: "Failed to generate content" }, { status: 500 })
  }
}

function generateLocalSummary(content: string): string {
  const lines = content.split("\n").filter((line) => line.trim())
  const sentences = content.match(/[^.!?]+[.!?]+/g) || []

  const words = content.toLowerCase().match(/\b[a-z]+\b/g) || []
  const wordFreq = new Map<string, number>()
  const stopWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "by",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
  ])

  words.forEach((word) => {
    if (word.length > 4 && !stopWords.has(word)) {
      wordFreq.set(word, (wordFreq.get(word) || 0) + 1)
    }
  })

  const keyTerms = Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([term]) => term)

  const sections: string[] = []

  if (keyTerms.length > 0) {
    sections.push("## Key Concepts")
    const uniqueTerms = new Set<string>()
    keyTerms.forEach((term) => {
      if (!uniqueTerms.has(term)) {
        uniqueTerms.add(term)
        // Find a sentence that contains this term to provide context
        const contextSentence = sentences.find((s) => s.toLowerCase().includes(term)) || ""
        const contextText = contextSentence.trim()
          ? contextSentence.substring(0, 120).trim()
          : "Important concept discussed in the material"

        sections.push(`- **${term.charAt(0).toUpperCase() + term.slice(1)}**: ${contextText}`)
      }
    })
  }

  sections.push("\n## Main Points")
  const mainPoints = lines.slice(0, Math.min(8, lines.length))
  mainPoints.forEach((line) => {
    if (line.length > 15) {
      sections.push(`- ${line}`)
    }
  })

  sections.push("\n## Summary Overview")
  const mainIdea =
    sentences.length > 0
      ? sentences[0].trim()
      : "These notes contain important educational material that has been analyzed and summarized."
  sections.push(mainIdea)

  return sections.join("\n")
}

function generateLocalQuiz(content: string): any[] {
  const lines = content.split("\n").filter((line) => line.trim() && line.length > 20)
  const sentences = content.match(/[^.!?]+[.!?]+/g) || []

  const wordCount = content.split(/\s+/).length
  let questionCount = Math.max(4, Math.min(Math.floor(wordCount / 50), 20))

  questionCount = Math.min(questionCount, Math.max(lines.length, sentences.length))

  const questions = []
  const questionTypes = ["mcq", "trueFalse", "shortAnswer"]

  for (let i = 0; i < questionCount; i++) {
    const contentIndex = Math.floor((i / questionCount) * Math.max(lines.length, sentences.length))
    const source = contentIndex < lines.length ? lines[contentIndex] : sentences[contentIndex - lines.length]
    const questionType = questionTypes[i % questionTypes.length]

    if (questionType === "mcq") {
      const options = [
        "It is a fundamental concept explained in the material",
        "It represents a supporting argument or evidence",
        "It provides a practical example or application",
        "It is a conclusion or summary of the topic",
      ]

      const shuffled = [...options].sort(() => Math.random() - 0.5)

      questions.push({
        type: "mcq",
        question: `What is the main idea about: "${source.substring(0, 60).trim()}"?`,
        options: shuffled,
        correct: shuffled.indexOf("It is a fundamental concept explained in the material"),
        explanation: `Based on the material: ${source.substring(0, 100).trim()}`,
      })
    } else if (questionType === "trueFalse") {
      questions.push({
        type: "trueFalse",
        question: `"${source.substring(0, 80).trim()}" - True or False?`,
        correct: Math.random() > 0.5 ? 0 : 1,
        explanation: `This statement relates to: ${source.substring(0, 100).trim()}`,
      })
    } else {
      questions.push({
        type: "shortAnswer",
        question: `Briefly explain: ${source.substring(0, 80).trim()}?`,
        keyTerms: ["concept", "important", "material"],
        explanation: `Key points to cover: ${source.substring(0, 100).trim()}`,
      })
    }
  }

  return questions
}
