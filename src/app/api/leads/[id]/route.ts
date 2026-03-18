import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, updateDoc, getDoc, Timestamp } from 'firebase/firestore';
import { verifyToken } from '@/lib/jwt';

function isAuthenticated(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  return !!verifyToken(token);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 });
    }

    const validStatuses = ['New', 'Contacted', 'Converted', 'Closed'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const docRef = doc(db, 'leads', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    await updateDoc(docRef, {
      status,
      updatedAt: Timestamp.now(),
    });

    const updatedDoc = await getDoc(docRef);
    const data = updatedDoc.data();

    return NextResponse.json({
      success: true,
      data: {
        _id: id,
        ...data,
        createdAt: data?.createdAt?.toDate?.()?.toISOString(),
        updatedAt: data?.updatedAt?.toDate?.()?.toISOString(),
      },
    });
  } catch (error) {
    console.error('Update Lead Status Error:', error);
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 });
  }
}
