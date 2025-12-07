import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message, apiKey, language, messages } = await request.json()

    if (!message || !apiKey) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // You can use OpenAI, Anthropic, Google Vertex AI, or any other provider
    // The user provides their own API key for their preferred provider

    // Example: Using OpenAI
    // Uncomment and modify based on your preferred AI provider

    /*
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4-turbo",
        messages: [
          ...messages,
          { role: "user", content: message },
        ],
        system: `You are a helpful medical AI assistant for MediAI, a healthcare platform in Nepal. 
                 Provide clear, accurate health information while always recommending professional medical consultation for serious conditions.
                 Respond in ${language === "ne" ? "Nepali" : "English"}.`,
      }),
    })

    const data = await response.json()
    return NextResponse.json({ response: data.choices[0].message.content })
    */

    // Placeholder response
    const aiResponses: { [key: string]: string } = {
      aspirin:
        "Aspirin is commonly used for pain relief and blood thinning. Common side effects include stomach irritation and bleeding.",
      fever:
        "For fever and cough, rest well, stay hydrated, and take paracetamol if needed. Seek medical help if symptoms persist.",
      storage:
        "Most medicines should be stored in cool, dry places away from direct sunlight. Always check the packaging for specific instructions.",
      bloodgroup:
        "Your blood group is important for transfusions and certain medications. It's recommended to know your blood type.",
    }

    let responseText =
      "I'm a placeholder AI. To enable full AI functionality, please integrate with your preferred AI provider API and provide the implementation."
    const lowerMessage = message.toLowerCase()

    for (const [key, value] of Object.entries(aiResponses)) {
      if (lowerMessage.includes(key)) {
        responseText = value
        break
      }
    }

    return NextResponse.json({ response: responseText })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}
