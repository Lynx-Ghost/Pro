"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, FileText, Star, Copy, RotateCcw, Share2, Tag } from "lucide-react";
import { Script } from "@/types";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/Toast";
import { useScripts } from "@/context/ScriptContext";
import { Button } from "./ui/Button";
import { ExportMenu } from "./ExportMenu";
import { useTheme } from "@/context/ThemeContext";

interface ScriptDisplayProps {
  script: Script;
  showActions?: boolean;
  onRegenerate?: () => void;
}

export function ScriptDisplay({ script, showActions = true, onRegenerate }: ScriptDisplayProps) {
  const { resolvedTheme } = useTheme();
  const { showToast } = useToast();
  const { toggleFavorite, addToChat } = useScripts();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(script.content);
      showToast("success", "Copied to clipboard!");
    } catch {
      showToast("error", "Failed to copy");
    }
  };

  const handleFavorite = () => {
    toggleFavorite(script.id);
    showToast("success", script.isFavorite ? "Removed from favorites" : "Added to favorites!");
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: script.topic,
          text: script.content,
        });
      } catch {
        showToast("info", "Share cancelled");
      }
    } else {
      handleCopy();
      showToast("info", "Copied to share!");
    }
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return "N/A";
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (minutes === 0) return `${secs}s`;
    return `${minutes}m ${secs}s`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg"
    >
      {/* Header */}
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-700">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {script.topic}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300">
                <Tag className="h-3 w-3" />
                {script.platform}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                {script.tone}
              </span>
              {script.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {showActions && (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFavorite}
                className={cn(
                  "transition-colors",
                  script.isFavorite && "text-yellow-500 hover:text-yellow-600"
                )}
              >
                <Star
                  className={cn("h-5 w-5", script.isFavorite && "fill-current")}
                />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleCopy}>
                <Copy className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleShare}>
                <Share2 className="h-5 w-5" />
              </Button>
              {onRegenerate && (
                <Button variant="ghost" size="sm" onClick={onRegenerate}>
                  <RotateCcw className="h-5 w-5" />
                </Button>
              )}
              <ExportMenu script={script} />
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 mt-4">
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <Clock className="h-4 w-4" />
            <span>{formatDuration(script.duration)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <FileText className="h-4 w-4" />
            <span>{script.wordCount} words</span>
          </div>
          <div className="text-sm text-zinc-500 dark:text-zinc-500">
            {script.createdAt.toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div
          className={cn(
            "prose prose-zinc dark:prose-invert max-w-none",
            "prose-p:text-zinc-700 dark:prose-p:text-zinc-300",
            "prose-headings:text-zinc-900 dark:prose-headings:text-zinc-100",
            "prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100",
            "prose-li:text-zinc-700 dark:prose-li:text-zinc-300",
            "whitespace-pre-wrap break-words leading-relaxed"
          )}
        >
          {script.content}
        </div>
      </div>

      {/* Duration Bar */}
      <div className="px-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (script.duration || 0) / 180 * 100)}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
            />
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-500 whitespace-nowrap">
            {formatDuration(script.duration)}
          </span>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
          Estimated duration based on platform norms
        </p>
      </div>
    </motion.div>
  );
}
