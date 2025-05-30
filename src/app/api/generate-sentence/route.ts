import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: NextRequest) {
  const { level, nativeLang, useClauses = false, useSeparable = false, useNegation = false, tense = "present simple",  } = await req.json();

  const prompt = `Generate a ${level.toUpperCase()}-level sentence or question in ${nativeLang}.` +
    (useClauses && ' The sentence should contain both a main clause and a subordinate clause.') + 
    (useSeparable && ' The sentence should contain at least one separable verb.') +
    (useNegation && ' The sentence should be negative.') +
    ` The sentence should use the ${tense}.)` +
    ' Just return the sentence.';

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
    });

    const sentence = completion.choices[0].message.content?.trim() ?? 'No sentence generated.';
    return NextResponse.json({ sentence });
  } catch (error) {
    return NextResponse.json({ error: `Failed to generate sentence. ${error}` }, { status: 500 });
  }
}