import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // Query pre-aggregated data
    const { data, error } = await supabase
      .from('analytics_daily')
      .select('total_sessions, calculator_usage, document_generated, leads_generated');

    if (error) {
      console.error('Analytics funnel error:', error);
      return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
    }

    const aggregated = data.reduce(
      (acc, curr) => {
        acc.total_users += curr.total_sessions || 0;
        acc.calculator_users += curr.calculator_usage || 0;
        acc.documents_generated += curr.document_generated || 0;
        acc.leads += curr.leads_generated || 0;
        return acc;
      },
      {
        total_users: 0,
        calculator_users: 0,
        documents_generated: 0,
        leads: 0,
      }
    );

    const conversion_rate = aggregated.total_users > 0 
      ? ((aggregated.leads / aggregated.total_users) * 100).toFixed(1) + '%' 
      : '0%';

    return NextResponse.json({
      ...aggregated,
      conversion_rate
    });
  } catch (error) {
    console.error('API Error (analytics/funnel):', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
