import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

const BACKEND_URL = 'http://localhost:8080/api/leads';

function isAuthenticated(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  return !!verifyToken(token);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Forward the request to the Spring Boot backend
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to create lead in backend' }, { status: response.status });
    }

    // Fire Zapier webhook if configured
    const zapierWebhookUrl = process.env.ZAPIER_WEBHOOK_URL;
    if (zapierWebhookUrl) {
      fetch(zapierWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(err => console.error('Zapier Webhook Error:', err));
    }

    // Rename id to _id for frontend compatibility if necessary
    const formattedLead = {
        ...data,
        _id: data.id
    };

    return NextResponse.json({ success: true, data: formattedLead }, { status: 201 });
  } catch (error) {
    console.error('Create Lead Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';
    
    // In a real scenario, you'd pass filters to the backend. 
    // For now, let's fetch all and let the backend handle it or simplify.
    // The backend getAllLeads doesn't have pagination yet, so we'll fetch all.
    const response = await fetch(BACKEND_URL);
    if (!response.ok) {
        throw new Error('Failed to fetch from backend');
    }
    const allLeads = await response.json();

    // Format leads for frontend
    const formattedLeads = allLeads.map((lead: any) => ({
      ...lead,
      _id: lead.id, // Frontend expects _id
      createdAt: lead.createdAt || new Date().toISOString(),
    }));

    // Simple in-memory pagination to match existing frontend expectations
    const pageInt = parseInt(page);
    const limitInt = parseInt(limit);
    const total = formattedLeads.length;
    const paginated = formattedLeads.slice((pageInt - 1) * limitInt, pageInt * limitInt);

    return NextResponse.json({
      success: true,
      data: paginated,
      pagination: {
        total,
        page: pageInt,
        pages: Math.ceil(total / limitInt),
      },
    });
  } catch (error) {
    console.error('Fetch Leads Error:', error);
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}

