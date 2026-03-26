"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Heart, ExternalLink, Activity } from "lucide-react";
import { useState } from "react";

const CHARITIES = [
  {
    id: 1,
    name: "Global Giving Foundation",
    category: "International Aid",
    location: "Global",
    description: "Providing relief and development to communities worldwide. Focusing on sustainable agriculture and clean water access.",
    impact: "$240.5k Raised"
  },
  {
    id: 2,
    name: "Youth Sports Initiative",
    category: "Youth & Education",
    location: "North America",
    description: "Empowering underprivileged youth through athletic programs and educational scholarships.",
    impact: "$112.3k Raised"
  },
  {
    id: 3,
    name: "Ocean Cleanup Coalition",
    category: "Environment",
    location: "Global",
    description: "Developing advanced technologies to rid the world's oceans of plastic and protect marine ecosystems.",
    impact: "$89.1k Raised"
  },
  {
    id: 4,
    name: "Veterans First Action",
    category: "Veterans",
    location: "National",
    description: "Providing mental health resources, housing assistance, and career transition support for veterans.",
    impact: "$156.8k Raised"
  }
];

export default function CharitiesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCharities = CHARITIES.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen py-20 pb-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Heart className="w-12 h-12 text-rose-500 mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">Impact.</span>
          </h1>
          <p className="text-xl text-slate-400">
            A minimum of 10% of every subscription goes directly to the charity of your choice. Explore our vetted partners below.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3 h-5 w-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search charities by name or cause..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/50 rounded-xl pl-12 pr-4 py-3 text-slate-200 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-slate-700">All Causes</Button>
            <Button variant="outline" className="border-slate-700 hidden sm:flex">Environment</Button>
            <Button variant="outline" className="border-slate-700 hidden sm:flex">Education</Button>
          </div>
        </div>

        {/* Charities Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCharities.map((charity, i) => (
             <motion.div 
               key={charity.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="glass-panel p-8 rounded-2xl flex flex-col h-full border-t border-rose-500/10 hover:border-rose-500/30 transition-colors"
             >
               <div className="flex justify-between items-start mb-4">
                 <span className="text-xs font-semibold uppercase tracking-wider text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full">
                   {charity.category}
                 </span>
                 <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium bg-emerald-500/10 px-3 py-1 rounded-full">
                   <Activity className="w-3 h-3" />
                   {charity.impact}
                 </div>
               </div>
               
               <h3 className="text-2xl font-bold mb-2">{charity.name}</h3>
               <div className="flex items-center gap-1 text-sm text-slate-500 mb-4">
                 <MapPin className="w-4 h-4" />
                 {charity.location}
               </div>
               
               <p className="text-slate-400 flex-1 mb-8">
                 {charity.description}
               </p>

               <div className="flex gap-3 mt-auto">
                 <Button className="flex-1 bg-white hover:bg-slate-200 text-slate-900">
                   Select Foundation
                 </Button>
                 <Button variant="outline" size="icon" className="border-slate-700 shrink-0">
                   <ExternalLink className="w-4 h-4 text-slate-400" />
                 </Button>
               </div>
             </motion.div>
          ))}
        </div>
        
        {filteredCharities.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            No charities found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
