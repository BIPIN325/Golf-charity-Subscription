"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Copy, Plus, ArrowRight, Trophy, Heart, Activity, CheckCircle2 } from "lucide-react";

export default function DrawsPage() {
  return (
    <div className="min-h-screen py-20 pb-32">
      <div className="container mx-auto px-4 max-w-5xl text-center mb-16">
        <span className="inline-block py-1 px-3 rounded-full bg-gold/10 text-gold text-sm font-medium mb-6">
          The Draw Engine
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
          Where Consistency Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-orange-400">Opportunity.</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Every month, a percentage of all subscription revenue is aggregated into three massive prize pools. Your active subscription is your ticket.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Prize Pools */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { match: "5", share: "40%", label: "Jackpot", desc: "Rolls over if unclaimed" },
            { match: "4", share: "35%", label: "Major Prize", desc: "Distributed equally among winners" },
            { match: "3", share: "25%", label: "Minor Prize", desc: "Distributed equally among winners" }
          ].map((tier, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-panel p-8 rounded-3xl relative overflow-hidden text-center ${i === 0 ? 'border-gold/30' : ''}`}
            >
              {i === 0 && <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gold/5 blur-[100px] pointer-events-none"></div>}
              
              <div className={`text-6xl font-black mb-2 ${i === 0 ? 'text-gold' : 'text-slate-200'}`}>{tier.share}</div>
              <div className="text-slate-400 text-sm font-medium mb-6 uppercase tracking-widest">Pool Share</div>
              
              <h3 className="text-2xl font-bold mb-2">{tier.match}-Number Match</h3>
              <p className="text-slate-300 mb-2 font-semibold text-lg">{tier.label}</p>
              <p className="text-slate-500 text-sm">{tier.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mechanics */}
        <div className="glass-panel p-10 md:p-16 rounded-3xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">How the Algorithm Works</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <h4 className="font-semibold text-white text-lg">Number Selection</h4>
                    <p className="text-slate-400">Five numbers are drawn at the end of every month. The system utilizes either a standard RNG or our proprietary weighted algorithm based on global score frequencies.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <h4 className="font-semibold text-white text-lg">Matching</h4>
                    <p className="text-slate-400">Your most recently tracked Stableford scores are compared against the drawn numbers. Match 3, 4, or 5 to win a share of the respective pool.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <h4 className="font-semibold text-white text-lg">Verification & Payout</h4>
                    <p className="text-slate-400">Winners are notified via dashboard and email. Simply upload a valid proof screenshot of your tracked scores to verify your win, and the payout is processed to your linked account.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/10 blur-[80px] rounded-full"></div>
              <div className="bg-slate-900 border border-slate-700/50 rounded-2xl p-8 relative z-10">
                <div className="mb-6 flex justify-between items-center border-b border-slate-800 pb-4">
                  <div className="text-sm text-slate-400">Previous Draw Results</div>
                  <div className="text-sm font-semibold text-white">February 2026</div>
                </div>
                
                <div className="flex justify-between gap-2 mb-8">
                  {[12, 28, 34, 41, 7].map((num, i) => (
                    <div key={i} className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${i === 4 ? 'bg-gold text-slate-900' : 'bg-slate-800 text-white border border-slate-700'}`}>
                      {num}
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Jackpot (5 Match)</span>
                    <span className="font-semibold text-gold">Rollover ($12,450)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Major (4 Match)</span>
                    <span className="text-white">3 Winners ($3,631 ea)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-400">Minor (3 Match)</span>
                    <span className="text-white">42 Winners ($185 ea)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
