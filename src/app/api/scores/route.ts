import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
// We use the anon key since we might not have service role, but in production,
// an API route that enforces business logic (like deleting old scores) should use a service role key.
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: Request) {
  try {
    const { userId, score } = await request.json();

    if (!userId || !score || score < 1 || score > 45) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    // 1. Insert the new score
    const { error: insertError } = await supabase
      .from('scores')
      .insert({ user_id: userId, score });

    if (insertError) throw insertError;

    // 2. Fetch all scores for the user to determine if we need to trim
    const { data: scores } = await supabase
      .from('scores')
      .select('id')
      .eq('user_id', userId)
      .order('date_played', { ascending: false });

    // 3. Keep only the 5 most recent
    if (scores && scores.length > 5) {
      const idsToDelete = scores.slice(5).map(s => s.id);
      
      const { error: deleteError } = await supabase
        .from('scores')
        .delete()
        .in('id', idsToDelete);
        
      if (deleteError) console.error("Failed to delete old scores:", deleteError);
    }

    return NextResponse.json({ success: true });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
