import { NextResponse } from 'next/server';
import { db } from '@/lib/firebaseAdmin';
import { QueryDocumentSnapshot } from 'firebase-admin/firestore';

export async function GET() {
  try {
    const snapshot = await db.collection('events').get();
    const events = snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const ref = await db.collection('events').add({
      ...body,
      createdAt: new Date().toISOString(),
    });
    return NextResponse.json({ id: ref.id, message: 'Event created!' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 });
  }
}