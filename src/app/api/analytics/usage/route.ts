import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // Newest 30 days, then reversed so the chart reads oldest -> newest
    const { data, error } = await supabase
      .from('analytics_daily')
      .select('date, calculator_usage, document_generated, leads_generated')
      .order('date', { ascending: false })
      .limit(30);

    if (error) {
      console.error('Analytics usage error:', error);
      return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
    }

    return NextResponse.json({ usage_trend: (data || []).reverse() });
  } catch (error) {
    console.error('API Error (analytics/usage):', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
