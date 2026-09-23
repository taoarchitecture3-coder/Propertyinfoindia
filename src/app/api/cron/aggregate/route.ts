import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';

// This endpoint should be triggered by a cron job (e.g. Vercel Cron)
export async function GET(request: Request) {
  try {
    if (!process.env.CRON_SECRET) {
      console.error('CRON_SECRET is not configured; refusing to run cron/aggregate.');
      return NextResponse.json({ error: 'Not configured' }, { status: 503 });
    }
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const supabase = getSupabaseAdmin();

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const dateStr = yesterday.toISOString().split('T')[0];

    // Get total sessions
    const { count: totalSessions } = await supabase
      .from('sessions')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', `${dateStr}T00:00:00Z`)
      .lt('created_at', `${dateStr}T23:59:59Z`);

    // Get calculator usage
    const { count: calcUsage } = await supabase
      .from('calculation_logs')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', `${dateStr}T00:00:00Z`)
      .lt('created_at', `${dateStr}T23:59:59Z`);

    // Get documents generated
    const { count: docsGenerated } = await supabase
      .from('documents')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', `${dateStr}T00:00:00Z`)
      .lt('created_at', `${dateStr}T23:59:59Z`);

    // Get leads generated
    const { count: leadsGenerated } = await supabase
      .from('leads')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', `${dateStr}T00:00:00Z`)
      .lt('created_at', `${dateStr}T23:59:59Z`);

    // Get top city (simplified: most common city from leads or sessions)
    const { data: cityData } = await supabase
      .from('leads')
      .select('city')
      .gte('created_at', `${dateStr}T00:00:00Z`)
      .lt('created_at', `${dateStr}T23:59:59Z`);

    let topCity = null;
    if (cityData && cityData.length > 0) {
      const counts: Record<string, number> = {};
      cityData.forEach(r => {
        if (r.city) {
          counts[r.city] = (counts[r.city] || 0) + 1;
        }
      });
      topCity = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, '');
    }

    // Upsert into analytics_daily
    const { error } = await supabase
      .from('analytics_daily')
      .upsert({
        date: dateStr,
        total_sessions: totalSessions || 0,
        calculator_usage: calcUsage || 0,
        document_generated: docsGenerated || 0,
        leads_generated: leadsGenerated || 0,
        top_city: topCity
      }, { onConflict: 'date' });

    if (error) throw error;

    return NextResponse.json({ success: true, date: dateStr });
  } catch (error) {
    console.error('Cron Error (aggregate):', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
