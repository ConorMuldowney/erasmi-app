import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: NextRequest) {
  const { sentence, userTranslation, targetLang, nativeLang, level } = await req.json();

  const prompt = `
    I am learning ${targetLang}.
    My language level is ${level}.
    I was given this sentence in ${nativeLang}: "${sentence}" to translate into ${targetLang}.
    My translation: "${userTranslation}"
    
    Please evaluate the translation for correctness and naturalness.
    If the translation is acceptable, respond with:
    - "Correct" followed by a brief explanation of why it's acceptable and what nuances it includes.
    If the translation is not fully correct or could be improved, respond with:
    - "Partially correct" or "Incorrect", followed by a corrected version and a brief explanation of the error or improvement.
    Accept natural, idiomatic variations and not only literal or model translations.
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
    });

    const feedback = completion.choices[0].message.content?.trim() ?? 'No feedback.';
    return NextResponse.json({ feedback });
  } catch (error) {
    return NextResponse.json({ error: `Failed to check translation. ${error}` }, { status: 500 });
  }
}