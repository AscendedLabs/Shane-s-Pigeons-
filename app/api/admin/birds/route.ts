import { NextResponse } from 'next/server';
import { birds as staticBirds } from '@/lib/data/birds';

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'dev-secret';

let birdsStore = [...staticBirds];

function checkAuth(request: Request): boolean {
  const url = new URL(request.url);
  const secret = url.searchParams.get('secret');
  return secret === ADMIN_SECRET;
}

export async function GET(request: Request) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json(birdsStore);
}

export async function POST(request: Request) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  birdsStore.push(body);
  return NextResponse.json(body, { status: 201 });
}
