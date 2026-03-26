import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  try {
    // 1. Fetch profiles
    const { data: profiles, error } = await supabase
      .from('profiles')
      .select('id, email, active_subscription, subscription_tier, created_at, selected_charity_id')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) throw error;

    // 2. Fetch all charities for a manual lookup map
    const { data: charities } = await supabase.from('charities').select('id, name');
    const charityMap: Record<number, string> = {};
    charities?.forEach((c: any) => { charityMap[c.id] = c.name; });

    const formattedUsers = (profiles || []).map((u: any) => ({
      id: u.id,
      email: u.email,
      status: u.active_subscription ? 'Active' : 'Inactive',
      plan: u.subscription_tier || 'None',
      charityName: u.selected_charity_id ? charityMap[u.selected_charity_id] || 'Unknown' : 'Unassigned',
      joined: u.created_at
    }));

    return NextResponse.json({ users: formattedUsers });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
