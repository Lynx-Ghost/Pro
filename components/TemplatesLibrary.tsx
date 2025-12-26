"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Sparkles, Copy, Zap } from "lucide-react";
import { ScriptTemplate, Platform, Tone } from "@/types";
import { Button } from "./ui/Button";
import { useToast } from "./ui/Toast";

const templates: ScriptTemplate[] = [
  {
    id: "youtube-tutorial",
    name: "Tutorial Walkthrough",
    platform: "youtube",
    tone: "educational",
    description: "Step-by-step guide for teaching viewers something new",
    prompt: "Create a beginner-friendly tutorial that teaches viewers how to [topic]. Include: 1) A hook that grabs attention 2) Clear step-by-step instructions 3) Common mistakes to avoid 4) A memorable conclusion",
    category: "Tutorial",
  },
  {
    id: "youtube-vlog",
    name: "Daily Vlog Style",
    platform: "youtube",
    tone: "casual",
    description: "Personal and relatable content for daily updates",
    prompt: "Write a personal vlog script about [topic]. Make it conversational, include personal stories, and engage viewers with questions.",
    category: "Vlog",
  },
  {
    id: "tiktok-trend",
    name: "Trending Hook",
    platform: "tiktok",
    tone: "humorous",
    description: "Quick and engaging content optimized for virality",
    prompt: "Create a 60-second TikTok about [topic] that's designed to go viral. Use trending sounds, quick transitions, and an unexpected twist.",
    category: "Viral",
  },
  {
    id: "tiktok-story",
    name: "Story Time",
    platform: "tiktok",
    tone: "dramatic",
    description: "Narrative-driven content with a strong storyline",
    prompt: "Write a story-time script about [topic]. Build suspense, create emotional connection, and end with a shocking revelation.",
    category: "Storytelling",
  },
  {
    id: "instagram-reel",
    name: "Reel Hook",
    platform: "instagram",
    tone: "inspirational",
    description: "Motivational content perfect for Reels format",
    prompt: "Create an inspiring 30-second Reel about [topic]. Start with a powerful quote, share a personal insight, and end with a call-to-action.",
    category: "Inspirational",
  },
  {
    id: "linkedin-thought",
    name: "Thought Leadership",
    platform: "linkedin",
    tone: "professional",
    description: "Professional insights for business audience",
    prompt: "Write a thought-provoking LinkedIn post about [topic]. Include: industry insights, data-backed claims, actionable takeaways, and a question to spark discussion.",
    category: "Professional",
  },
  {
    id: "twitter-thread",
    name: "Viral Thread",
    platform: "twitter",
    tone: "inspirational",
    description: "Thread format for sharing comprehensive content",
    prompt: "Create a viral Twitter thread about [topic]. Break it into 8-10 tweets with: 1) Hook 2) Problem 3) Solution steps 4) Examples 5) Conclusion 6) CTA",
    category: "Thread",
  },
  {
    id: "facebook-community",
    name: "Community Post",
    platform: "facebook",
    tone: "casual",
    description: "Engaging content for community building",
    prompt: "Write a Facebook post that builds community around [topic]. Make it relatable, ask questions, encourage comments and sharing.",
    category: "Community",
  },
];

interface TemplatesLibraryProps {
  onSelectTemplate: (template: ScriptTemplate) => void;
  selectedPlatform?: Platform;
}

export function TemplatesLibrary({ onSelectTemplate, selectedPlatform }: TemplatesLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { showToast } = useToast();

  const categories = ["All", ...Array.from(new Set(templates.map((t) => t.category)))];

  const filteredTemplates = templates.filter(
    (t) =>
      (selectedCategory === "All" || t.category === selectedCategory) &&
      (!selectedPlatform || t.platform === selectedPlatform)
  );

  const handleUseTemplate = (template: ScriptTemplate) => {
    onSelectTemplate(template);
    showToast("success", `Template "${template.name}" selected!`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-violet-600" />
          Script Templates
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mt-1">
          Start with a pre-made template for faster results
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? "bg-violet-600 text-white shadow-lg shadow-violet-500/30"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => (
          <motion.div
            key={template.id}
            whileHover={{ y: -4 }}
            className="group relative p-5 rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-violet-500/50 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-violet-100 dark:bg-violet-900/30">
                  <Sparkles className="h-4 w-4 text-violet-600" />
                </div>
                <span className="text-xs font-medium text-violet-600 dark:text-violet-400 uppercase tracking-wide">
                  {template.category}
                </span>
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-500">
                {template.platform}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
              {template.name}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-2">
              {template.description}
            </p>

            <Button
              variant="primary"
              size="sm"
              onClick={() => handleUseTemplate(template)}
              className="w-full flex items-center justify-center gap-2"
            >
              <Zap className="h-4 w-4" />
              Use Template
            </Button>

            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-violet-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
