import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, city, budget, session_id, source, intent } = body;

    if (!name || !phone || !city) {
      return NextResponse.json({ error: 'Name, Phone, and City are required' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('leads')
      .insert([
        { 
          name, 
          phone, 
          city, // maintaining existing field for compatibility 
          budget,
          session_id,
          source,
          intent
        }
      ])
      .select('id');

    if (error) {
      console.error('Supabase Error (lead/track):', error);
      // Fallback: gracefully fail, do not break UI
      return NextResponse.json({ success: false, error: 'Failed to save lead' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API Error (lead/track):', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
