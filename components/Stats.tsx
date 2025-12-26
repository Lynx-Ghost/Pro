"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Clock, Award } from "lucide-react";
import { useScripts } from "@/context/ScriptContext";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: number;
  color: string;
}

function StatCard({ label, value, icon, trend, color }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-6 shadow-sm"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {label}
          </p>
          <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mt-2">
            {value}
          </p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className={cn("h-4 w-4", trend > 0 ? "text-green-500" : "text-red-500")} />
              <span className={trend > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                {trend > 0 ? "+" : ""}{trend}%
              </span>
              <span className="text-zinc-500 dark:text-zinc-500">from last week</span>
            </div>
          )}
        </div>
        <div className={cn("p-3 rounded-xl", color)}>{icon}</div>
      </div>
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-full" />
    </motion.div>
  );
}

export function Stats() {
  const { stats } = useScripts();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Your Statistics
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mt-1">
          Track your script generation activity
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Scripts Generated"
          value={stats.totalScripts}
          icon={<BarChart3 className="h-6 w-6 text-violet-600" />}
          trend={12}
          color="bg-violet-100 dark:bg-violet-900/30"
        />

        <StatCard
          label="Most Used Platform"
          value={stats.mostUsedPlatform.charAt(0).toUpperCase() + stats.mostUsedPlatform.slice(1)}
          icon={<TrendingUp className="h-6 w-6 text-blue-600" />}
          color="bg-blue-100 dark:bg-blue-900/30"
        />

        <StatCard
          label="Favorite Tone"
          value={stats.favoriteTone.charAt(0).toUpperCase() + stats.favoriteTone.slice(1)}
          icon={<Award className="h-6 w-6 text-amber-600" />}
          color="bg-amber-100 dark:bg-amber-900/30"
        />

        <StatCard
          label="Scripts This Week"
          value={stats.weeklyCount}
          icon={<Clock className="h-6 w-6 text-green-600" />}
          trend={8}
          color="bg-green-100 dark:bg-green-900/30"
        />
      </div>
    </div>
  );
}
