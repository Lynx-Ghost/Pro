"use client";

import React from "react";
import { motion } from "framer-motion";
import { Youtube, Twitter, Instagram, Linkedin, Facebook, Music, FileImage, Send } from "lucide-react";
import { Platform } from "@/types";
import { cn } from "@/lib/utils";

interface PlatformSelectorProps {
  selected: Platform;
  onSelect: (platform: Platform) => void;
}

const platforms: { id: Platform; name: string; icon: any; color: string }[] = [
  { id: "youtube", name: "YouTube", icon: Youtube, color: "bg-red-500" },
  { id: "tiktok", name: "TikTok", icon: Music, color: "bg-black dark:bg-white" },
  { id: "instagram", name: "Instagram", icon: Instagram, color: "bg-gradient-to-br from-purple-500 to-pink-500" },
  { id: "twitter", name: "Twitter/X", icon: Twitter, color: "bg-blue-400" },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "bg-blue-600" },
  { id: "facebook", name: "Facebook", icon: Facebook, color: "bg-blue-500" },
  { id: "pinterest", name: "Pinterest", icon: FileImage, color: "bg-red-600" },
  { id: "snapchat", name: "Snapchat", icon: Send, color: "bg-yellow-400" },
];

export function PlatformSelector({ selected, onSelect }: PlatformSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Select Platform
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {platforms.map((platform) => {
          const Icon = platform.icon;
          const isSelected = selected === platform.id;

          return (
            <motion.button
              key={platform.id}
              onClick={() => onSelect(platform.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "relative p-4 rounded-xl border-2 transition-all duration-200",
                "flex flex-col items-center gap-2",
                "hover:border-violet-500/50 dark:hover:border-violet-500/50",
                isSelected
                  ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30"
                  : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
              )}
            >
              <div
                className={cn(
                  "p-2.5 rounded-lg",
                  platform.color,
                  isSelected ? "ring-2 ring-violet-500 ring-offset-2" : ""
                )}
              >
                <Icon className="h-5 w-5 text-white" />
              </div>
              <span
                className={cn(
                  "text-xs font-medium",
                  isSelected
                    ? "text-violet-700 dark:text-violet-300"
                    : "text-zinc-600 dark:text-zinc-400"
                )}
              >
                {platform.name}
              </span>
              {isSelected && (
                <motion.div
                  layoutId="platform-indicator"
                  className="absolute inset-0 rounded-xl border-2 border-violet-500 pointer-events-none"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
