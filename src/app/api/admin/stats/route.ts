import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET() {
  try {
    // 1. Active Subscribers
    const { count: activeCount } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('active_subscription', true);

    // 2. Total Prize Pool (Sum of all draws)
    const { data: draws } = await supabase.from('draws').select('total_pool');
    const totalPool = draws?.reduce((acc, draw) => acc + Number(draw.total_pool), 0) || 0;

    // 3. Charity Contributions (Estimated from Active Subscribers)
    const { data: profiles } = await supabase
      .from('profiles')
      .select('subscription_tier, charity_contribution_percentage')
      .eq('active_subscription', true);

    let totalCharity = 0;
    profiles?.forEach(p => {
      const basePrice = p.subscription_tier === 'LEGACY' ? 49.99 : 24.99;
      const percentage = p.charity_contribution_percentage || 10;
      totalCharity += (basePrice * (percentage / 100));
    });

    // 4. Pending Winners
    const { count: pendingWinners } = await supabase
      .from('winnings')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'PENDING');

    return NextResponse.json({ 
      activeSubscribers: activeCount || 0,
      totalPool,
      totalCharity: Math.round(totalCharity * 100) / 100, // round to 2 decimals
      pendingWinners: pendingWinners || 0
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
