import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, city, budget } = body;

    if (!name || !phone || !city) {
      return NextResponse.json({ error: 'Name, Phone, and City are required' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('leads')
      .insert([
        { name, phone, city, budget }
      ])
      .select('id');

    if (error) throw error;

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('API Error (leads):', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
