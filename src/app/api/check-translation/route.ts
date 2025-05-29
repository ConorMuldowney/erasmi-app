import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: NextRequest) {
  const { sentence, userTranslation, targetLang, nativeLang, level } = await req.json();

  const prompt = `
    I am learning ${targetLang}.
    My language level is ${level}.
    I was given this ${nativeLang} sentence: "${sentence}" to translate.
    I am translating it to: "${userTranslation}".
    Is the translation correct?
    If so return "Correct"
    If not, return "Incorrect" followed by the correct translation.
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
    });

    const feedback = completion.choices[0].message.content?.trim() ?? 'No feedback.';
    return NextResponse.json({ feedback });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to check translation' }, { status: 500 });
  }
}