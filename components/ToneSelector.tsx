"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Smile, Sparkles, TrendingUp, GraduationCap, Drama, Search, Minus } from "lucide-react";
import { Tone } from "@/types";
import { cn } from "@/lib/utils";

interface ToneSelectorProps {
  selected: Tone;
  onSelect: (tone: Tone) => void;
}

const tones: { id: Tone; name: string; icon: any; description: string }[] = [
  { id: "professional", name: "Professional", icon: Briefcase, description: "Formal and business-like" },
  { id: "casual", name: "Casual", icon: Smile, description: "Relaxed and conversational" },
  { id: "humorous", name: "Humorous", icon: Sparkles, description: "Funny and entertaining" },
  { id: "inspirational", name: "Inspirational", icon: TrendingUp, description: "Motivating and uplifting" },
  { id: "educational", name: "Educational", icon: GraduationCap, description: "Informative and teaching" },
  { id: "dramatic", name: "Dramatic", icon: Drama, description: "Intense and emotional" },
  { id: "suspenseful", name: "Suspenseful", icon: Search, description: "Mysterious and intriguing" },
  { id: "minimalist", name: "Minimalist", icon: Minus, description: "Concise and direct" },
];

export function ToneSelector({ selected, onSelect }: ToneSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Select Tone
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {tones.map((tone) => {
          const Icon = tone.icon;
          const isSelected = selected === tone.id;

          return (
            <motion.button
              key={tone.id}
              onClick={() => onSelect(tone.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "p-3 rounded-lg border-2 transition-all duration-200",
                "flex flex-col items-center gap-2 text-center",
                "hover:border-violet-500/50 dark:hover:border-violet-500/50",
                isSelected
                  ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30"
                  : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  isSelected ? "text-violet-600 dark:text-violet-400" : "text-zinc-500"
                )}
              />
              <span
                className={cn(
                  "text-sm font-medium",
                  isSelected
                    ? "text-violet-700 dark:text-violet-300"
                    : "text-zinc-600 dark:text-zinc-400"
                )}
              >
                {tone.name}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-500">
                {tone.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
