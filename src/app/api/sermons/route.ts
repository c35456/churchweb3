import { NextRequest, NextResponse } from 'next/server';

// This API route fetches sermons from Planning Center API
// It keeps API credentials secure on the server side

export async function GET(request: NextRequest) {
  const applicationId = process.env.PLANNING_CENTER_APPLICATION_ID;
  const secret = process.env.PLANNING_CENTER_SECRET;
  const channelId = process.env.PLANNING_CENTER_CHANNEL_ID || '5927';

  if (!applicationId || !secret) {
    return NextResponse.json(
      { error: 'Planning Center API credentials not configured' },
      { status: 500 }
    );
  }

  try {
    const { getPlanningCenterSermons } = await import('@/lib/planning-center');
    const sermons = await getPlanningCenterSermons(applicationId, secret, channelId);
    
    return NextResponse.json({ sermons });
  } catch (error: any) {
    console.error('Error fetching sermons:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch sermons' },
      { status: 500 }
    );
  }
}

