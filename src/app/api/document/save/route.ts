import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { session_id, type, input_data, generated_content, file_url } = body;

    if (!session_id || !type || !input_data) {
      return NextResponse.json({ success: false, error: 'session_id, type, and input_data are required' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('documents')
      .insert([
        { 
          session_id, 
          type, 
          input_data, 
          generated_content, 
          file_url 
        }
      ])
      .select('id')
      .single();

    if (error) {
      console.error('Supabase Error (document/save):', error);
      return NextResponse.json({ success: false, error: 'Failed to save document' }, { status: 500 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API Error (document/save):', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}
