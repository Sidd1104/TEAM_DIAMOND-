import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { verifyToken } from '@/lib/jwt';

function isAuthenticated(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  return !!verifyToken(token);
}

const LEADS_COLLECTION = 'leads';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      title = '',
      firstName = '',
      lastName = '',
      fullName,
      email,
      mobile,
      city,
      course,
      mode,
      queryType,
      message
    } = body;

    // Resolve the full name — support both old (fullName) and new (firstName+lastName) formats
    const resolvedFirstName = firstName || (fullName ? fullName.split(' ').slice(1, -1).join(' ') : '');
    const resolvedLastName = lastName || (fullName ? fullName.split(' ').pop() : '');
    const resolvedFullName = fullName || `${title} ${firstName} ${lastName}`.trim();

    // Validation
    if (!resolvedFullName || !email || !mobile || !city || !course || !mode || !queryType) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const phoneRegex = /^\d{10,15}$/;
    if (!phoneRegex.test(mobile)) {
      return NextResponse.json({ error: 'Invalid mobile number' }, { status: 400 });
    }

    // Save to Firestore with separate name fields
    const leadData = {
      title,
      firstName: resolvedFirstName,
      lastName: resolvedLastName,
      fullName: resolvedFullName,
      email,
      mobile,
      city,
      course,
      mode,
      queryType,
      message: message || '',
      status: 'New',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    const docRef = await addDoc(collection(db, LEADS_COLLECTION), leadData);

    const savedLead = {
      _id: docRef.id,
      ...leadData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Fire Zapier webhook — send all fields separately so they appear distinctly in Zapier
    const zapierWebhookUrl = process.env.ZAPIER_WEBHOOK_URL;
    if (zapierWebhookUrl) {
      fetch(zapierWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: docRef.id,
          title,
          firstName: resolvedFirstName,
          lastName: resolvedLastName,
          fullName: resolvedFullName,
          email,
          mobile,
          city,
          course,
          mode,
          queryType,
          message: message || '',
          status: 'New',
          createdAt: new Date().toISOString(),
        }),
      }).catch(err => console.error('Zapier Webhook Error:', err));
    }

    return NextResponse.json({ success: true, data: savedLead }, { status: 201 });
  } catch (error) {
    console.error('Create Lead Error:', error);

    return NextResponse.json({ error: 'Failed to create lead' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search')?.toLowerCase() || '';
    const courseFilter = searchParams.get('course');
    const statusFilter = searchParams.get('status');
    const limitParam = parseInt(searchParams.get('limit') || '50');
    const page = parseInt(searchParams.get('page') || '1');

    // Build Firestore query
    let q = query(collection(db, LEADS_COLLECTION), orderBy('createdAt', 'desc'));

    // Firestore doesn't support full-text search or $or natively,
    // so we fetch all and filter in memory for search.
    // For course/status we can add where clauses.
    const constraints: any[] = [orderBy('createdAt', 'desc')];

    if (courseFilter && courseFilter !== 'All') {
      constraints.push(where('course', '==', courseFilter));
    }
    if (statusFilter && statusFilter !== 'All') {
      constraints.push(where('status', '==', statusFilter));
    }

    q = query(collection(db, LEADS_COLLECTION), ...constraints);

    const snapshot = await getDocs(q);
    let leads = snapshot.docs.map(doc => ({
      _id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
      updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
    }));

    // Client-side search filter (name, email, mobile)
    if (search) {
      leads = leads.filter(l =>
        (l as any).fullName?.toLowerCase().includes(search) ||
        (l as any).email?.toLowerCase().includes(search) ||
        (l as any).mobile?.includes(search)
      );
    }

    const total = leads.length;
    const paginated = leads.slice((page - 1) * limitParam, page * limitParam);

    return NextResponse.json({
      success: true,
      data: paginated,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limitParam),
      },
    });
  } catch (error) {
    console.error('Fetch Leads Error:', error);
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}
