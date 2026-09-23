import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { session_id, type, input_json, result_json } = body;

    if (!session_id || !type) {
      return NextResponse.json({ success: false, error: 'session_id and type are required' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('calculation_logs')
      .insert([
        { 
          session_id, 
          type, 
          input_json, 
          result_json 
        }
      ])
      .select('id')
      .single();

    if (error) {
      console.error('Supabase Error (log/calculation):', error);
      return NextResponse.json({ success: false, error: 'Failed to log calculation' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API Error (log/calculation):', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
