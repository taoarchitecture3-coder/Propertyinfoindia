import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('analytics_daily')
      .select('top_city')
      .not('top_city', 'is', null);

    if (error) {
      console.error('Analytics cities error:', error);
      return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
    }

    const cityCounts: Record<string, number> = {};
    data.forEach(row => {
      if (row.top_city) {
        cityCounts[row.top_city] = (cityCounts[row.top_city] || 0) + 1;
      }
    });

    const topCities = Object.entries(cityCounts)
      .map(([city, count]) => ({ city, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    return NextResponse.json({ top_cities: topCities });
  } catch (error) {
    console.error('API Error (analytics/cities):', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
