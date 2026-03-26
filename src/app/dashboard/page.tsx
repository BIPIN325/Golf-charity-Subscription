"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Activity, Trophy, Heart, CheckCircle2, ArrowRight, Plus, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [newScore, setNewScore] = useState<string>("");
  const [charities, setCharities] = useState<any[]>([]);
  const [isChangingCharity, setIsChangingCharity] = useState(false);
  const [tempCharityId, setTempCharityId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      router.push("/login");
      return;
    }
    
    setUser(session.user);

    // Fetch profile
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (profileData) setProfile(profileData);

    // Fetch scores
    const { data: scoresData } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", session.user.id)
      .order("date_played", { ascending: false })
      .limit(5);

    if (scoresData) setScores(scoresData);

    // Fetch charities
    const { data: charitiesData } = await supabase.from("charities").select("*").order('id');
    if (charitiesData) setCharities(charitiesData);

    setLoading(false);
  };

  const handleAddScore = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseInt(newScore);
    if (!isNaN(val) && val >= 1 && val <= 45 && user) {
      
      const req = await fetch("/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, score: val }),
      });

      if (req.ok) {
        setNewScore("");
        fetchData(); // Refresh scores
      } else {
        alert("Failed to add score");
      }
    }
  };

  const handleChangeCharity = async () => {
    if (!tempCharityId || !user) return;
    const { error } = await supabase
      .from("profiles")
      .update({ selected_charity_id: tempCharityId })
      .eq("id", user.id);
      
    if (!error) {
      setProfile({ ...profile, selected_charity_id: tempCharityId });
      setIsChangingCharity(false);
    } else {
      alert("Failed to update charity");
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.email?.split('@')[0]}</h1>
            <p className="text-slate-400">Manage your performance, tracking, and charity all from one place.</p>
          </div>
          <div className="flex items-center gap-4">
            {profile?.active_subscription ? (
              <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-4 py-2 rounded-full border border-emerald-500/20 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4" /> Subscription Active ({profile.subscription_tier})
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-rose-500/10 text-rose-500 px-4 py-2 rounded-full border border-rose-500/20 text-sm font-medium">
                No Active Subscription
              </div>
            )}
            <Button variant="ghost" size="icon" onClick={handleSignOut} className="text-slate-400 hover:text-white">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </header>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Score Tracker */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel rounded-2xl p-6 md:p-8"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Activity className="w-5 h-5 text-blue-400" />
                  Performance Tracking
                </h2>
                <span className="text-sm text-slate-400">Last 5 Rounds</span>
              </div>
              
              <div className="flex flex-wrap gap-4 mb-8">
                {scores.map((s, i) => (
                  <div key={s.id} className={`flex-1 min-w-[3.5rem] flex flex-col items-center justify-center py-4 rounded-xl border ${i === 0 ? 'bg-blue-600/20 border-blue-500/30' : 'bg-slate-800/30 border-white/5'}`}>
                    <span className="text-xs text-slate-500 mb-1">Round {scores.length - i}</span>
                    <span className={`text-2xl font-bold ${i === 0 ? 'text-blue-400' : 'text-slate-200'}`}>{s.score}</span>
                  </div>
                ))}
                {Array.from({ length: Math.max(0, 5 - scores.length) }).map((_, i) => (
                  <div key={`empty-${i}`} className="flex-1 min-w-[3.5rem] flex flex-col items-center justify-center py-4 rounded-xl border border-dashed border-slate-700 bg-slate-800/10">
                    <span className="text-slate-600">-</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddScore} className="flex gap-3 mt-4">
                <input 
                  type="number" 
                  min="1" 
                  max="45"
                  value={newScore}
                  onChange={(e) => setNewScore(e.target.value)}
                  placeholder="Enter new Stableford score (1-45)"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <Button type="submit" disabled={!newScore} className="bg-blue-600 hover:bg-blue-700 h-auto px-6">
                  <Plus className="w-4 h-4 mr-2" /> Add Score
                </Button>
              </form>
            </motion.div>

            {/* Winnings & Draws */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none"></div>
              <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
                <Trophy className="w-5 h-5 text-gold" />
                Draws & Winnings
              </h2>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-900/50 border border-white/5 rounded-xl p-5">
                  <span className="text-sm text-slate-400 mb-1 block">Next Draw In</span>
                  <span className="text-2xl font-bold text-white">14 Days</span>
                </div>
                <div className="bg-slate-900/50 border border-white/5 rounded-xl p-5">
                  <span className="text-sm text-slate-400 mb-1 block">Your Total Winnings</span>
                  <span className="text-2xl font-bold text-emerald-400">$0.00</span>
                </div>
              </div>
              
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 text-center">
                <p className="text-slate-400 mb-4">No recent winnings to claim. Keep playing and ensure your subscription is active!</p>
                <Button variant="outline" className="border-slate-700">View Past Draws</Button>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Charity Status */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-panel rounded-2xl p-6"
            >
              <h2 className="text-lg font-semibold flex items-center gap-2 mb-6">
                <Heart className="w-5 h-5 text-rose-500" />
                Your Impact
              </h2>
              
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center text-rose-400 border border-rose-500/20">
                  <Heart className="w-8 h-8 fill-rose-500/20" />
                </div>
                {isChangingCharity ? (
                  <div className="mt-4 space-y-3">
                    <select 
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-blue-500 text-sm"
                      value={tempCharityId || profile?.selected_charity_id || ""}
                      onChange={(e) => setTempCharityId(parseInt(e.target.value))}
                    >
                      <option value="">Select a Charity</option>
                      {charities.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <div className="flex gap-2 text-sm mt-4">
                       <Button className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleChangeCharity}>Save</Button>
                       <Button variant="outline" className="flex-1 border-slate-700" onClick={() => setIsChangingCharity(false)}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="font-medium text-white mb-1">
                      {profile?.selected_charity_id ? charities.find(c => c.id === profile.selected_charity_id)?.name || `Charity ID: ${profile.selected_charity_id}` : "No Charity Selected"}
                    </h3>
                    <p className="text-xs text-slate-400">Receiving {profile?.charity_contribution_percentage || 10}% of your subscription</p>
                    <Button variant="outline" className="w-full text-sm border-slate-700 mt-4" onClick={() => { setTempCharityId(profile?.selected_charity_id); setIsChangingCharity(true); }}>Change Charity</Button>
                  </>
                )}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-panel rounded-2xl p-6"
            >
              <h2 className="text-lg font-semibold mb-4">Account Settings</h2>
              <ul className="space-y-2">
                <li>
                  <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition-colors text-sm text-slate-300">
                    Manage Subscription <ArrowRight className="w-4 h-4 opacity-50" />
                  </button>
                </li>
                <li>
                  <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition-colors text-sm text-slate-300">
                    Billing History <ArrowRight className="w-4 h-4 opacity-50" />
                  </button>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
