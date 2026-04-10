import { NextResponse } from 'next/server';
import { birds as staticBirds } from '@/lib/data/birds';

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'dev-secret';
let birdsStore = [...staticBirds];

function checkAuth(request: Request): boolean {
  const url = new URL(request.url);
  return url.searchParams.get('secret') === ADMIN_SECRET;
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const bird = birdsStore.find(b => b.id === id);
  if (!bird) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(bird);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const body = await request.json();
  birdsStore = birdsStore.map(b => b.id === id ? { ...b, ...body } : b);
  return NextResponse.json(body);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  birdsStore = birdsStore.filter(b => b.id !== id);
  return NextResponse.json({ success: true });
}
