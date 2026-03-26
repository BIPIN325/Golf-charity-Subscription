"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Coins, LogOut, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();
  const { theme, toggle } = useTheme();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--nav-bg)] backdrop-blur-md transition-colors duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--gold)]/20 text-[var(--gold)] relative overflow-hidden">
            <div className="absolute inset-0 bg-[var(--gold)] blur-xl opacity-20"></div>
            <Coins size={20} className="relative z-10" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Impact<span className="text-[var(--gold)]">Draw</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/charities" className="text-sm font-medium text-[var(--muted)] hover:text-white hover:bg-[#ffab45] px-4 py-2 rounded-full transition-all duration-300">Charities</Link>
          <Link href="/draws" className="text-sm font-medium text-[var(--muted)] hover:text-white hover:bg-[#ffab45] px-4 py-2 rounded-full transition-all duration-300">Draw Mechanics</Link>
          <Link href="/dashboard" className="text-sm font-medium text-[var(--muted)] hover:text-white hover:bg-[#ffab45] px-4 py-2 rounded-full transition-all duration-300">Dashboard</Link>
        </nav>

        <div className="flex items-center gap-3">
          {/* Sign In / Log Out */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              <LogOut size={15} /> Log Out
            </button>
          ) : (
            <Link href="/login" className="hidden sm:block text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
              Sign In
            </Link>
          )}

          {/* Dark / Light mode toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--foreground)] hover:bg-[var(--gold)]/10 hover:border-[var(--gold)]/40 transition-all duration-300"
          >
            {theme === "dark" ? (
              <Sun size={16} className="text-[var(--gold)]" />
            ) : (
              <Moon size={16} className="text-[var(--primary)]" />
            )}
          </button>

          <Button asChild className="bg-white text-slate-900 hover:bg-slate-200">
            <Link href="/subscribe">Subscribe Now</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
