import { NextResponse } from 'next/server';
import { birdsStore } from '@/lib/store/birdsStore';

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'dev-secret';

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
  const idx = birdsStore.findIndex(b => b.id === id);
  if (idx !== -1) birdsStore[idx] = { ...birdsStore[idx], ...body };
  return NextResponse.json(body);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!checkAuth(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const idx = birdsStore.findIndex(b => b.id === id);
  if (idx !== -1) birdsStore.splice(idx, 1);
  return NextResponse.json({ success: true });
}
