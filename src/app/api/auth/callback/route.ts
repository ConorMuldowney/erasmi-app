import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  const { id, email, name } = await request.json();

  if (!id || !email) {
    return NextResponse.json({ error: 'Missing id or email' }, { status: 400 });
  }

  const user = await prisma.user.upsert({
    where: { id },
    update: { email, name },
    create: { id, email, name },
  });

  return NextResponse.json(user);
}