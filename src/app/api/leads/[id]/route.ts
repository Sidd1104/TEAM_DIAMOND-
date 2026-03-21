import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

const BACKEND_URL = 'http://localhost:8080/api/leads';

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

    const response = await fetch(`${BACKEND_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
        return NextResponse.json({ error: 'Failed to update lead in backend' }, { status: response.status });
    }

    const updatedLead = await response.json();

    return NextResponse.json({
      success: true,
      data: {
        ...updatedLead,
        _id: updatedLead.id,
      },
    });
  } catch (error) {
    console.error('Update Lead Status Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

