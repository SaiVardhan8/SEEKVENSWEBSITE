import { NextRequest, NextResponse } from 'next/server';
import { ChatGroq } from "@langchain/groq";

export async function POST(request: NextRequest) {
  try {
    const { eventtitle } = await request.json();

    if (!eventtitle) {
      return NextResponse.json({ error: "Blog title is required." }, { status: 400 });
    }

    const chat = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY!,
      model: "llama-3.3-70b-versatile",
    });

    const prompt = `Write a compelling event description for the titled event "${eventtitle}", targeted at business owners and professionals.
Do not repeat the event title in the first sentence.
Maintain a professional tone and highlight the event’s value, key takeaways, and why it matters to the target audience.
Structure the content in a minimum of 4 paragraphs, focusing on benefits, relevance, and any unique features (e.g., expert speakers, workshops, networking opportunities).

At the end, include a final section clearly marked as:
"Key Details: <list or brief summary of date, location, registration info, or format>"`;

    const result = await chat.invoke(prompt);
    const fullContent = result.content;

    // Extract conclusion if marked
   // const [contentPart, conclusionPart] = fullContent.split(/Conclusion:\s*/i);

    return NextResponse.json({
      content: fullContent
      //conclusion: conclusionPart?.trim() || "",
    });

  } catch (error) {
    console.error('Error generating blog content:', error);
    return NextResponse.json({ error: 'Failed to generate blog content' }, { status: 500 });
  }
}
