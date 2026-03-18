import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { verifyToken } from '@/lib/jwt';

function isAuthenticated(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return false;
  return !!verifyToken(token);
}

export async function GET(req: NextRequest) {
  try {
    if (!isAuthenticated(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const snapshot = await getDocs(collection(db, 'leads'));
    const leads = snapshot.docs.map(doc => doc.data());

    const totalLeads = leads.length;
    const convertedLeads = leads.filter(l => l.status === 'Converted').length;
    const conversionRate = totalLeads === 0 ? 0 : Math.round((convertedLeads / totalLeads) * 100);

    // Status breakdown
    const statusBreakdown: Record<string, number> = {};
    leads.forEach(l => {
      const s = l.status || 'New';
      statusBreakdown[s] = (statusBreakdown[s] || 0) + 1;
    });

    // Course breakdown
    const courseMap: Record<string, number> = {};
    leads.forEach(l => {
      const c = l.course || 'Other';
      courseMap[c] = (courseMap[c] || 0) + 1;
    });

    const courseBreakdown = Object.entries(courseMap)
      .map(([_id, count]) => ({ _id, count }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      success: true,
      data: {
        totalLeads,
        conversionRate,
        convertedLeads,
        statusBreakdown,
        courseBreakdown,
      },
    });
  } catch (error) {
    console.error('Fetch Analytics Error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
