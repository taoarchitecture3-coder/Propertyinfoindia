import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const { session_id, step, metadata } = await request.json();

    if (!session_id || !step) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 });
    }

    const { error } = await supabase
      .from('session_funnel')
      .insert([{ session_id, step, metadata }]);

    if (error) {
      console.error('Supabase Error (intelligence/funnel):', error);
      return NextResponse.json({ success: false, error: 'Failed to record event' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error (intelligence/funnel):', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
