import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { session_id, intent, last_action } = body;

    if (!session_id) {
      return NextResponse.json({ success: false, error: 'session_id is required' }, { status: 400 });
    }

    const updates: any = { updated_at: new Date().toISOString() };
    if (intent) updates.intent = intent;
    if (last_action) updates.last_action = last_action;

    const { data, error } = await getSupabaseAdmin()
      .from('sessions')
      .update(updates)
      .eq('id', session_id)
      .select('id')
      .single();

    if (error) {
      console.error('Supabase Error (session/update):', error);
      return NextResponse.json({ success: false, error: 'Failed to update session' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API Error (session/update):', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
