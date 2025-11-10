export async function POST(request: Request) {
  try {
    const { sessionId, content } = await request.json()

    // This endpoint can be used for background processing
    // For now, content generation happens on-demand in the study session

    return Response.json({ success: true })
  } catch (error) {
    console.error("Error processing notes:", error)
    return Response.json({ error: "Failed to process notes" }, { status: 500 })
  }
}
