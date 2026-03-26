import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

// Simplified Draw Engine Algorithm Mock
export async function POST() {
  try {
    // 1. Generate 5 random winning numbers between 1 and 45
    const winningNumbers: number[] = [];
    while(winningNumbers.length < 5) {
      const num = Math.floor(Math.random() * 45) + 1;
      if (!winningNumbers.includes(num)) {
        winningNumbers.push(num);
      }
    }

    // 2. Fetch all active subscribers
    const { data: users } = await supabase
      .from('profiles')
      .select('id')
      .eq('active_subscription', true);

    const activeUsers = users?.length || 0;
    
    // Simulate pool logic: $5 per subscriber goes to the pool
    const totalPool = activeUsers * 5; 
    const match5Prize = totalPool * 0.40;
    const match4Prize = totalPool * 0.35;
    const match3Prize = totalPool * 0.25;

    // 3. Create a draw record
    const { data: draw, error: drawError } = await supabase
      .from('draws')
      .insert({
        month: new Date().toLocaleString('default', { month: 'long' }),
        year: new Date().getFullYear(),
        status: 'PUBLISHED',
        winning_numbers: winningNumbers,
        total_pool: totalPool,
        match_5_prize: match5Prize,
        match_4_prize: match4Prize,
        match_3_prize: match3Prize
      })
      .select()
      .single();

    if (drawError) throw drawError;

    // 4. Determine winners
    const { data: scores } = await supabase.from('scores').select('user_id, score');
    const userScores: Record<string, number[]> = {};
    if (scores) {
      scores.forEach(s => {
        if (!userScores[s.user_id]) userScores[s.user_id] = [];
        userScores[s.user_id].push(s.score);
      });
    }

    const match5: string[] = [];
    const match4: string[] = [];
    const match3: string[] = [];

    const activeUserIds = users?.map(u => u.id) || [];
    
    Object.entries(userScores).forEach(([userId, userNumArr]) => {
      if (!activeUserIds.includes(userId)) return;
      
      // Calculate matches, ensuring we don't double count if a user entered the same score twice?
      // Simple logic: for each score the user has, check if it's in winningNumbers
      let matchCount = 0;
      userNumArr.forEach(num => {
        if (winningNumbers.includes(num)) matchCount++;
      });
      
      if (matchCount === 5) match5.push(userId);
      else if (matchCount === 4) match4.push(userId);
      else if (matchCount === 3) match3.push(userId);
    });

    const winningsToInsert: any[] = [];
    if (match5.length > 0) {
      const prize = match5Prize / match5.length;
      match5.forEach(uid => winningsToInsert.push({ draw_id: draw.id, user_id: uid, match_type: 5, prize_amount: prize }));
    }
    if (match4.length > 0) {
      const prize = match4Prize / match4.length;
      match4.forEach(uid => winningsToInsert.push({ draw_id: draw.id, user_id: uid, match_type: 4, prize_amount: prize }));
    }
    if (match3.length > 0) {
      const prize = match3Prize / match3.length;
      match3.forEach(uid => winningsToInsert.push({ draw_id: draw.id, user_id: uid, match_type: 3, prize_amount: prize }));
    }

    if (winningsToInsert.length > 0) {
      const { error: winError } = await supabase.from('winnings').insert(winningsToInsert);
      if (winError) console.error("Error inserting winnings:", winError);
    }
    
    return NextResponse.json({ 
      success: true, 
      draw, 
      winningNumbers,
      winnersCount: { match5: match5.length, match4: match4.length, match3: match3.length },
      message: 'Draw executed and published successfully.' 
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
