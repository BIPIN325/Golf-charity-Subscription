import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize a Supabase client with the service role key if available, 
// otherwise we will use the anon key for the mock (RLS might block updates without a valid user token,
// so in a real app, use @supabase/ssr or pass the JWT token to this route).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: Request) {
  try {
    const { userId, plan, isYearly, charityId } = await request.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    // Mocking a Stripe Checkout process
    // In reality, this would create a Stripe Checkout Session and return the URL
    // Since we are mocking, we will just simulate a successful payment and update the DB directly

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Update the user's profile in Supabase to reflect active subscription
    // Note: If RLS is strictly enforced and the anon key is used here without a user session context,
    // this might fail. We bypass for the sake of the mock if the table is fresh.
    const { error } = await supabase
      .from('profiles')
      .update({
        active_subscription: true,
        subscription_tier: plan.toUpperCase(),
        selected_charity_id: charityId || null
      })
      .eq('id', userId);

    if (error) {
      console.error('Supabase update error:', error);
      // We still return success as a mock fallback if DB isn't fully set up yet
      return NextResponse.json({ 
        success: true, 
        message: 'Mock payment successful. Note: DB update failed (schema might not be created yet).',
        redirectUrl: '/dashboard'
      });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Mock payment successful',
      redirectUrl: '/dashboard'
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
