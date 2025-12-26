"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GitCompareArrows, Copy, Zap } from "lucide-react";
import { Script, Platform, Tone } from "@/types";
import { Button } from "./ui/Button";
import { useScripts } from "@/context/ScriptContext";
import { useToast } from "./ui/Toast";
import { copyToClipboard } from "@/lib/export";

interface ABTestingProps {
  topic: string;
  platform: Platform;
  onClose: () => void;
}

export function ABTesting({ topic, platform, onClose }: ABTestingProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [scriptA, setScriptA] = useState<Script | null>(null);
  const [scriptB, setScriptB] = useState<Script | null>(null);
  const { generateScript } = useScripts();
  const { showToast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);

    try {
      const [generatedA, generatedB] = await Promise.all([
        generateScript(topic, platform, "casual"),
        generateScript(topic, platform, "professional"),
      ]);

      setScriptA(generatedA);
      setScriptB(generatedB);
    } catch (error) {
      showToast("error", "Failed to generate scripts");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async (script: Script) => {
    const success = await copyToClipboard(script.content);
    if (success) {
      showToast("success", "Copied to clipboard!");
    }
  };

  const handleSelect = (script: Script) => {
    showToast("success", "Script selected!");
    onClose();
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
              <GitCompareArrows className="h-6 w-6 text-violet-600" />
              A/B Testing Preview
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mt-1">
              Compare two versions side-by-side
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            ×
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {(!scriptA || !scriptB) && !isGenerating ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mb-4">
                <GitCompareArrows className="h-8 w-8 text-violet-600" />
              </div>
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                A/B Testing Mode
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 max-w-md">
                Generate two versions of your script with different approaches to compare
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={handleGenerate}
                className="mt-4 flex items-center gap-2"
              >
                <Zap className="h-5 w-5" />
                Generate A/B Test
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
                Generating A/B test variants...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Version A */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Version A - {scriptA?.tone}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => scriptA && handleCopy(scriptA)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="primary" size="sm" onClick={() => scriptA && handleSelect(scriptA)}>
                      Select
                    </Button>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
                  <pre className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300 font-sans">
                    {scriptA?.content}
                  </pre>
                </div>
                <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                  <span>{scriptA?.wordCount} words</span>
                  <span>•</span>
                  <span>{scriptA?.duration}s</span>
                </div>
              </div>

              {/* Version B */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">
                      B
                    </div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                      Version B - {scriptB?.tone}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => scriptB && handleCopy(scriptB)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="primary" size="sm" onClick={() => scriptB && handleSelect(scriptB)}>
                      Select
                    </Button>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
                  <pre className="whitespace-pre-wrap text-sm text-zinc-700 dark:text-zinc-300 font-sans">
                    {scriptB?.content}
                  </pre>
                </div>
                <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                  <span>{scriptB?.wordCount} words</span>
                  <span>•</span>
                  <span>{scriptB?.duration}s</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {scriptA && scriptB && (
          <div className="p-6 border-t border-zinc-200 dark:border-zinc-700">
            <div className="flex justify-end">
              <Button onClick={handleGenerate}>Regenerate</Button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
