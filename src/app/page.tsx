"use client";

import * as React from "react";
import {
  Activity,
  ArrowRight,
  Heart,
  Menu,
  Trophy,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

import { motion, useAnimation, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const navigationItems = [
  { title: "HOW IT WORKS", href: "#how-it-works" },
  { title: "CHARITIES", href: "/charities" },
  { title: "DRAWS", href: "/draws" },
  { title: "PRICING", href: "/subscribe" },
];

const labels = [
  { icon: TrendingUp, label: "Track Your Scores" },
  { icon: Trophy, label: "Win Monthly Prizes" },
  { icon: Heart, label: "Give to Charity" },
];

const features = [
  {
    icon: TrendingUp,
    label: "Track Performance",
    description:
      "Log your Stableford scores and track your last 5 rounds. Your performance directly influences your prize draw participation.",
  },
  {
    icon: Trophy,
    label: "Monthly Prize Draws",
    description:
      "Every active subscriber is entered into a monthly draw. Match 3, 4, or 5 numbers to win from a growing prize pool.",
  },
  {
    icon: Activity,
    label: "Charitable Impact",
    description:
      "A guaranteed 10% of your subscription goes to a charity of your choice. Every round you play creates real-world impact.",
  },
];

const perks = [
  "Unrestricted Dashboard Access",
  "Automatic Monthly Draw Entry",
  "10% Charity Guarantee",
  "Cancel Anytime",
];

export default function Home() {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  React.useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [controls, isInView]);

  const titleWords = ["PLAY.", "WIN.", "GIVE.", "REPEAT."];

  return (
    <div className="flex flex-col min-h-screen bg-background">

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24">
          <div className="flex flex-col items-center text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0 }}
              className="inline-block py-1 px-4 rounded-full border border-white/10 bg-white/5 text-gold text-sm font-mono font-medium mb-8"
            >
              Track. Win. Give Back.
            </motion.span>

            <motion.h1
              initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="relative font-mono text-5xl font-bold sm:text-6xl md:text-7xl lg:text-8xl max-w-4xl mx-auto leading-tight"
            >
              {titleWords.map((text, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.4, duration: 1.2 }}
                  className={`inline-block mx-3 md:mx-4 ${index === 1
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-gold to-orange-400"
                      : index === 2
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"
                        : ""
                    }`}
                >
                  {text}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0, duration: 1.2 }}
              className="mx-auto mt-8 max-w-2xl text-xl text-slate-400 font-mono leading-relaxed"
            >
              The premier golf subscription platform that transforms your
              performance into real-world charitable impact — and massive monthly
              prize draws.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-12 flex flex-wrap justify-center gap-8"
            >
              {labels.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 1.2 + index * 0.15,
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                  }}
                  className="flex items-center gap-2 px-4"
                >
                  <feature.icon className="h-5 w-5 text-gold" />
                  <span className="text-sm font-mono text-slate-600">
                    {feature.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.8,
                duration: 0.6,
                type: "spring",
                stiffness: 100,
                damping: 10,
              }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-12"
            >
              <Button
                size="lg"
                className="btn-fill-sweep rounded-full h-14 px-12 text-base font-mono"
                asChild
              >
                <Link href="/subscribe">
                  GET STARTED <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-none h-14 px-8 text-base border-white/20 font-mono"
                asChild
              >
                <Link href="/draws">EXPLORE DRAWS</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* How It Works - Feature Cards */}
        <section
          id="how-it-works"
          className="container mx-auto px-4 py-24 border-t border-[var(--background)]"
          ref={ref}
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            variants={{
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, type: "spring" },
              },
            }}
            className="text-center text-4xl font-mono font-bold mb-4"
          >
            A New Era of Engagement
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={controls}
            variants={{
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, delay: 0.1 },
              },
            }}
            className="text-center text-slate-400 font-mono mb-14 text-lg"
          >
            Three pillars that redefine the subscription experience.
          </motion.p>

          <div className="grid md:grid-cols-3 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 50 }}
                animate={controls}
                variants={{
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: 0.3 + index * 0.3,
                      duration: 1.2,
                      type: "spring",
                      stiffness: 50,
                      damping: 15,
                    },
                  },
                }}
                whileHover={{ 
                  scale: 1.03, 
                  y: -5,
                  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                  zIndex: 20
                }}
                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                className="flex flex-col items-center text-center p-8 bg-background border border-[var(--background)] hover:border-gold/30 transition-colors rounded-[10px]"
              >
                <div className="mb-6 rounded-full bg-gold/10 p-4">
                  <feature.icon className="h-8 w-8 text-gold" />
                </div>
                <h3 className="mb-4 text-xl font-mono font-bold">
                  {feature.label}
                </h3>
                <p className="text-slate-400 font-mono text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 relative overflow-hidden border-t border-[var(--background)]">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto glass-panel p-10 md:p-16 rounded-[10px] border border-[var(--background)]"
            >
              <h2 className="text-3xl md:text-5xl font-mono font-bold mb-6">
                Ready to make your mark?
              </h2>
              <p className="text-xl text-slate-400 font-mono mb-10">
                Join a community of driven golfers transforming personal
                achievement into collective good.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10 text-left">
                {perks.map((perk, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-gold shrink-0" />
                    <span className="text-slate-500 font-mono text-sm">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="btn-fill-sweep rounded-full h-14 px-12 text-lg font-mono w-full sm:w-auto"
                asChild
              >
                <Link href="/subscribe">
                  BECOME A MEMBER <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
