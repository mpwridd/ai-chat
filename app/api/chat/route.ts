import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const mimo = new OpenAI({
  apiKey: process.env.MIMO_API_KEY || 'aa406b5cad694aea9772f883fe759eadb71b55ffc811db971863cc8d0804ceda',
  baseURL: process.env.MIMO_BASE_URL || 'http://100.91.112.121:8317/v1',
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    const stream = await mimo.chat.completions.create({
      model: process.env.MIMO_MODEL || 'Mimo-V2.5-Pro',
      messages: [
        { role: 'system', content: 'You are a helpful, knowledgeable AI assistant. Provide clear, accurate, and well-formatted responses. Use markdown formatting when appropriate.' },
        ...messages,
      ],
      stream: true,
      max_tokens: 4096,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content || '';
            if (content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ choices: [{ delta: { content } }] })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        } catch (err) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: 'Stream error' })}\n\n`));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
