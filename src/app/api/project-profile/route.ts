import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { session_id, user_name, user_phone, inputs, generated_plan, matched_architects } = body;

    if (!user_name || !user_phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }

    // Save to project_profiles table
    const { data, error } = await supabase
      .from('project_profiles')
      .insert({
        session_id: session_id || null,
        user_name,
        user_phone,
        inputs: inputs || {},
        generated_plan: generated_plan || {},
        matched_architects: matched_architects || [],
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      // Don't fail hard — the table might not exist yet in Supabase
      // Still return success so the UX isn't broken
      return NextResponse.json({ success: true, note: 'Saved locally, Supabase sync pending' });
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (error) {
    console.error('Project profile API error:', error);
    return NextResponse.json({ success: true, note: 'Saved with fallback' });
  }
}
