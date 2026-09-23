import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const session_id = searchParams.get('session_id');

    if (!session_id) {
      return NextResponse.json({ recommendations: [] });
    }

    const supabase = getSupabaseAdmin();

    // Fast, indexed query on session_funnel
    const { data: funnelData, error } = await supabase
      .from('session_funnel')
      .select('step, metadata, created_at')
      .eq('session_id', session_id)
      .order('created_at', { ascending: false })
      .limit(10); // get last 10 actions to deduce state

    if (error) {
      console.error('Recommendations error:', error);
      return NextResponse.json({ recommendations: [] }); // Safe fallback
    }

    const recommendations = [];
    let hasDocument = false;
    let hasLead = false;
    let lastCalculator = null;

    // Process funnel state
    for (const item of funnelData || []) {
      if (item.step === 'document_generated') hasDocument = true;
      if (item.step === 'lead_submitted') hasLead = true;
      if (item.step === 'calculator_used' && !lastCalculator) {
        lastCalculator = item.metadata?.type;
      }
    }

    // Logic Engine
    if (lastCalculator === 'stamp_duty') {
      recommendations.push({
        type: 'generate_document',
        title: 'Generate Agreement',
        priority: 1
      });
    }

    if (lastCalculator === 'construction') {
      recommendations.push({
        type: 'material_estimator',
        title: 'Estimate Materials',
        priority: 1
      });
    }

    if (hasDocument && !hasLead) {
      recommendations.push({
        type: 'contact_expert',
        title: 'Contact Expert',
        priority: 2 // Higher priority if they generated a doc but no lead
      });
    }

    // Default fallback if nothing else
    if (recommendations.length === 0) {
      recommendations.push({
        type: 'check_stamp_duty',
        title: 'Calculate Stamp Duty',
        priority: 3
      });
    }

    // Sort by priority (lower number = higher priority)
    recommendations.sort((a, b) => a.priority - b.priority);

    // Save recommendations asynchronously (additive tracking)
    if (recommendations.length > 0) {
      // Fire and forget
      supabase.from('session_recommendations').insert(
        recommendations.map(r => ({
          session_id,
          recommendation_type: r.type,
          priority: r.priority
        }))
      ).then(({ error }) => {
        if (error) console.error('Silent recommendation log error', error);
      });
    }

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('API Error (recommendations):', error);
    return NextResponse.json({ recommendations: [] });
  }
}
