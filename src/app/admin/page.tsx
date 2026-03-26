"use client";

import { useState, useEffect } from "react";
import { Users, Trophy, Heart, Settings, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [isRunningDraw, setIsRunningDraw] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, usersRes] = await Promise.all([
          fetch('/api/admin/stats'),
          fetch('/api/admin/users')
        ]);
        const statsData = await statsRes.json();
        const usersData = await usersRes.json();
        if (statsData) setStats(statsData);
        if (usersData?.users) setUsers(usersData.users);
      } catch (err) {
        console.error("Failed to fetch admin data", err);
      }
    }
    fetchData();
  }, []);

  const handleRunDraw = async () => {
    setIsRunningDraw(true);
    try {
      const res = await fetch("/api/admin/run-draw", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        alert("Draw executed successfully! \n" + JSON.stringify(data.winnersCount, null, 2));
      } else {
        alert("Draw failed: " + data.error);
      }
    } catch (err) {
      alert("An error occurred");
    } finally {
      setIsRunningDraw(false);
    }
  };

  return (
    <div className="min-h-screen py-10 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 px-4 py-8 hidden md:block">
        <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6 px-4">Admin Portal</div>
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <LayoutDashboard size={18} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab("users")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'users' ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <Users size={18} /> Users & Subscriptions
          </button>
          <button 
            onClick={() => setActiveTab("draws")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'draws' ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <Trophy size={18} /> Draw Management
          </button>
          <button 
            onClick={() => setActiveTab("charities")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'charities' ? 'bg-blue-600/10 text-blue-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <Heart size={18} /> Charities
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-8 py-8">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold mb-2">Platform Overview</h1>
            <p className="text-slate-400">Manage subscriptions, draws, and charitable impact.</p>
          </div>
          <Button variant="outline" className="border-slate-700"><Settings className="w-4 h-4 mr-2" /> Global Settings</Button>
        </header>

        {activeTab === 'overview' && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Active Subscribers", value: stats?.activeSubscribers ?? "-", growth: "Live" },
            { label: "Total Prize Pool", value: `$${stats?.totalPool ?? "0.00"}`, growth: "Live" },
            { label: "Charity Contributions", value: `$${stats?.totalCharity ?? "0.00"}`, growth: "Live" },
            { label: "Pending Winners", value: stats?.pendingWinners ?? "-", growth: stats?.pendingWinners > 0 ? "Action Required" : "Current", isAlert: stats?.pendingWinners > 0 }
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-6 rounded-xl border border-white/5">
              <div className="text-slate-400 text-sm mb-2">{stat.label}</div>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className={`text-xs font-medium ${stat.isAlert ? 'text-rose-400' : 'text-emerald-400'}`}>{stat.growth}</div>
            </div>
          ))}
        </div>

        <div className="glass-panel rounded-2xl border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center">
            <h2 className="text-lg font-semibold">Recent Registrations</h2>
            <Button variant="ghost" className="text-sm text-blue-400 hover:text-blue-300">View All</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/50 text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-medium">User</th>
                  <th className="px-6 py-4 font-medium">Plan</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Selected Charity</th>
                  <th className="px-6 py-4 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {users.map((user: any, i: number) => (
                  <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{user.email.split('@')[0]}</div>
                      <div className="text-slate-500 text-xs">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{user.plan}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{user.charityName}</td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">Edit</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </>
        )}

        {activeTab === 'draws' && (
          <div className="glass-panel p-8 rounded-2xl border border-white/5">
            <h2 className="text-xl font-bold mb-4">Execute Monthly Draw</h2>
            <p className="text-slate-400 mb-6">
              Running the draw will generate winning numbers, calculate the active prize pool, and match subscriber scores to determine winners.
            </p>
            <Button onClick={handleRunDraw} disabled={isRunningDraw} className="bg-blue-600 hover:bg-blue-700">
              {isRunningDraw ? "Running Draw..." : "Run Monthly Draw Now"}
            </Button>
          </div>
        )}

        {activeTab === 'users' && <div className="text-slate-400 p-8 glass-panel rounded-xl">Users table module...</div>}
        {activeTab === 'charities' && <div className="text-slate-400 p-8 glass-panel rounded-xl">Charity management module...</div>}
      </main>
    </div>
  );
}
