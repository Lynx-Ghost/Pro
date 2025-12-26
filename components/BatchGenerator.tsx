"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Download, Sparkles, X } from "lucide-react";
import { Platform, Tone, Script } from "@/types";
import { Button } from "./ui/Button";
import { useScripts } from "@/context/ScriptContext";
import { useToast } from "./ui/Toast";
import { copyToClipboard } from "@/lib/export";
import { useConfetti } from "@/hooks/useConfetti";

interface BatchGeneratorProps {
  topic: string;
  platform: Platform;
  tone: Tone;
  onClose: () => void;
}

export function BatchGenerator({ topic, platform, tone, onClose }: BatchGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [scripts, setScripts] = useState<Script[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { trigger } = useConfetti();
  const { generateScript } = useScripts();
  const { showToast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);
    setScripts([]);

    const variations: Tone[] = [
      tone,
      tone === "casual" ? "humorous" : "casual",
      tone === "professional" ? "educational" : "professional",
      "inspirational",
      tone === "dramatic" ? "suspenseful" : "dramatic",
      "minimalist",
    ];

    const generatedScripts: Script[] = [];
    
    for (let i = 0; i < variations.length; i++) {
      try {
        const script = await generateScript(topic, platform, variations[i]);
        generatedScripts.push(script);
        setScripts((prev) => [...prev, script]);
      } catch (error) {
        console.error("Error generating variation:", error);
      }
    }

    setIsGenerating(false);
    trigger();
    showToast("success", "Generated 5 variations!");
  };

  const handleCopy = async (script: Script) => {
    const success = await copyToClipboard(script.content);
    if (success) {
      showToast("success", "Copied to clipboard!");
    }
  };

  const handleSelect = (script: Script, index: number) => {
    setSelectedIndex(index);
    // This would normally save or use the selected script
    showToast("success", `Selected variation ${index + 1}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-700">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-violet-600" />
              Batch Generator
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">
              Generate 5 unique variations at once
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {scripts.length === 0 && !isGenerating ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mb-4">
                <Sparkles className="h-8 w-8 text-violet-600" />
              </div>
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                Ready to Generate
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md">
                Create 5 unique variations of your script with different tones and styles
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={handleGenerate}
                className="mt-4"
              >
                Generate Variations
              </Button>
            </div>
          ) : isGenerating ? (
            <div className="flex flex-col items-center justify-center h-64">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border-4 border-violet-500 border-t-transparent"
              />
              <p className="text-zinc-600 dark:text-zinc-400 mt-4">
                Generating variations...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {scripts.map((script, index) => (
                <motion.div
                  key={script.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedIndex === index
                      ? "border-violet-500 bg-violet-50 dark:bg-violet-950/30"
                      : "border-zinc-200 dark:border-zinc-700 hover:border-violet-500/50"
                  }`}
                  onClick={() => handleSelect(script, index)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                        Variation {index + 1}
                      </h4>
                      <span className="text-sm text-zinc-600 dark:text-zinc-400">
                        {script.tone}
                      </span>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => handleCopy(script)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-zinc-700 dark:text-zinc-300 line-clamp-4">
                    {script.content}
                  </p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-zinc-600 dark:text-zinc-400">
                    <span>{script.wordCount} words</span>
                    <span>•</span>
                    <span>{script.duration}s</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {scripts.length > 0 && (
          <div className="p-6 border-t border-zinc-200 dark:border-zinc-700">
            <div className="flex justify-between items-center">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {selectedIndex !== null ? `Selected variation ${selectedIndex + 1}` : "Click a variation to select"}
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleGenerate}>
                  Regenerate All
                </Button>
                <Button variant="primary" onClick={onClose}>
                  Done
                </Button>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
