"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Shield, Star, Heart } from "lucide-react";
import Link from "next/link";

export default function SubscribePage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Invest in your game. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-orange-400">Transform lives.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400"
          >
            Join the only subscription platform that automatically donates 10% of your fee to charity while entering you into massive monthly prize drops.
          </motion.p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-slate-800/50 p-1 rounded-full flex items-center border border-white/5">
            <button 
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${!isYearly ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${isYearly ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-white"}`}
            >
              Yearly <span className="bg-gold text-slate-900 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Base Plan */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-8 rounded-3xl relative overflow-hidden"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">Impact Member</h3>
              <p className="text-slate-400 text-sm">Everything you need to play, track, and win.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-5xl font-black">${isYearly ? "19.99" : "24.99"}</span>
              <span className="text-slate-400">/mo</span>
            </div>
            {isYearly && <p className="text-emerald-400 text-sm font-medium mb-6">Billed $239.88 annually</p>}
            
            <ul className="space-y-4 mb-8">
              {[
                "10% automatically given to charity",
                "Full access to Stableford score tracking",
                "1 automatic entry to monthly draw",
                "Access to winner dashboard",
                "Cancel anytime"
              ].map((feature, i) => (
                <li key={i} className="flex flex-start gap-3 text-slate-300">
                  <Check className="h-5 w-5 text-blue-400 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button className="w-full h-12 text-base bg-white text-slate-900 hover:bg-slate-200" asChild>
              <Link href="/register?plan=impact">Select Plan</Link>
            </Button>
          </motion.div>

          {/* Premium Plan */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-8 rounded-3xl relative overflow-hidden border-gold/30 bg-slate-800/80"
          >
            <div className="absolute top-0 right-0 bg-gold text-slate-900 text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
              Most Popular
            </div>
            <div className="absolute top-[-50%] right-[-50%] w-[100%] h-[100%] rounded-full bg-gold/10 blur-[80px] pointer-events-none"></div>

            <div className="mb-8 relative z-10">
              <h3 className="text-2xl font-bold mb-2 text-gold flex items-center gap-2">
                Legacy Member <Star className="h-5 w-5 fill-gold" />
              </h3>
              <p className="text-slate-400 text-sm">Maximum impact. Maximum reward possibilities.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-2 relative z-10">
              <span className="text-5xl font-black">${isYearly ? "39.99" : "49.99"}</span>
              <span className="text-slate-400">/mo</span>
            </div>
            {isYearly && <p className="text-emerald-400 text-sm font-medium mb-6 relative z-10">Billed $479.88 annually</p>}
            
            <ul className="space-y-4 mb-8 relative z-10">
              {[
                "20% automatically given to charity",
                "Full access to Stableford score tracking",
                "3 automatic entries to monthly draw",
                "Priority winner verification",
                "Exclusive charity events access"
              ].map((feature, i) => (
                <li key={i} className="flex flex-start gap-3 text-slate-100">
                  <Check className="h-5 w-5 text-gold shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button className="w-full h-12 text-base bg-gradient-to-r from-gold to-orange-500 hover:from-orange-500 hover:to-gold text-slate-900 border-none relative z-10" asChild>
              <Link href="/register?plan=legacy">Select Premium</Link>
            </Button>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-slate-400 text-sm">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-slate-500" />
            <span>Secure PCI-Compliant Checkout via Stripe</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            <span>Guaranteed charity payouts monthly</span>
          </div>
        </div>
      </div>
    </div>
  );
}
