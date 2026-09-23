import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseAdmin';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { session_id, city_id, intent, last_action } = body;

    // If no session_id provided, generate one
    const id = session_id || uuidv4();

    const { data, error } = await getSupabaseAdmin()
      .from('sessions')
      .insert([
        { 
          id, 
          city_id: city_id || null, 
          intent: intent || null, 
          last_action: last_action || 'init'
        }
      ])
      .select('id')
      .single();

    if (error) {
      // If session already exists, it will throw a unique constraint error. 
      // We can just ignore and return success with the same id
      if (error.code === '23505') {
        return NextResponse.json({ success: true, session_id: id });
      }
      console.error('Supabase Error (session/init):', error);
      return NextResponse.json({ success: false, error: 'Failed to initialize session' }, { status: 500 });
    }

    return NextResponse.json({ success: true, session_id: data.id });
  } catch (error) {
    console.error('API Error (session/init):', error);
    // Graceful failure
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
