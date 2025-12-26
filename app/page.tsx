"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, History, Star, BarChart3, LayoutTemplate, Layers, Keyboard, X, Wand2, Loader2 } from "lucide-react";
import { ScriptProvider, useScripts } from "@/context/ScriptContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PlatformSelector } from "@/components/PlatformSelector";
import { ToneSelector } from "@/components/ToneSelector";
import { ScriptDisplay } from "@/components/ScriptDisplay";
import { SavedScripts } from "@/components/SavedScripts";
import { Stats } from "@/components/Stats";
import { TemplatesLibrary } from "@/components/TemplatesLibrary";
import { BatchGenerator } from "@/components/BatchGenerator";
import { ABTesting } from "@/components/ABTesting";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useConfetti } from "@/hooks/useConfetti";
import { Platform, Tone, ScriptTemplate, TabType } from "@/types";

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>("generate");
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState<Platform>("youtube");
  const [tone, setTone] = useState<Tone>("casual");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showBatch, setShowBatch] = useState(false);
  const [showAB, setShowAB] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const { trigger, isPlaying } = useConfetti();
  const { generateScript, currentScript, addScript, setCurrentScript } = useScripts();

  const tabs = [
    { id: "generate" as TabType, label: "Generate", icon: Sparkles },
    { id: "saved" as TabType, label: "Saved Scripts", icon: History },
    { id: "templates" as TabType, label: "Templates", icon: LayoutTemplate },
    { id: "stats" as TabType, label: "Statistics", icon: BarChart3 },
  ];

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setIsGenerating(true);
    try {
      const script = await generateScript(topic, platform, tone);
      addScript(script);
      trigger();
    } catch (error) {
      console.error("Error generating script:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectTemplate = (template: ScriptTemplate) => {
    setPlatform(template.platform);
    setTone(template.tone);
    setTopic(template.prompt.replace(/\[.*?\]/g, "").trim());
    setActiveTab("generate");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-violet-50 dark:from-black dark:via-zinc-950 dark:to-violet-950/20">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <Wand2 className="h-5 w-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-zinc-950" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  ScriptGen AI
                </h1>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  AI-Powered Content Creator
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowHelp(true)}
                className="hidden sm:flex items-center gap-2"
              >
                <Keyboard className="h-4 w-4" />
                <span className="hidden md:inline">Shortcuts</span>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <nav className="sticky top-24 space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-500/30"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{tab.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Quick Stats */}
            <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-200 dark:border-violet-800/30">
              <div className="flex items-center gap-2 mb-3">
                <Star className="h-4 w-4 text-violet-600" />
                <span className="text-sm font-medium text-violet-700 dark:text-violet-300">
                  Pro Tip
                </span>
              </div>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                Use batch generation to create multiple variations and pick the best one!
              </p>
            </div>
          </aside>

          {/* Main Panel */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {activeTab === "generate" && (
                <motion.div
                  key="generate"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-xl border border-zinc-200 dark:border-zinc-700">
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
                      Generate Script
                    </h2>

                    <div className="space-y-6">
                      <Input
                        label="What's your topic?"
                        placeholder="e.g., How to start a vegetable garden, Tips for better sleep..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      />

                      <PlatformSelector selected={platform} onSelect={setPlatform} />
                      <ToneSelector selected={tone} onSelect={setTone} />

                      <div className="flex flex-wrap gap-3">
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={handleGenerate}
                          disabled={!topic.trim() || isGenerating}
                          isLoading={isGenerating}
                          className="flex-1 sm:flex-none"
                        >
                          {isGenerating ? (
                            <>
                              <Loader2 className="h-5 w-5 animate-spin" />
                              Generating...
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-5 w-5" />
                              Generate Script
                            </>
                          )}
                        </Button>

                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => setShowBatch(true)}
                          className="flex items-center gap-2"
                        >
                          <Layers className="h-5 w-5" />
                          Batch Generate
                        </Button>

                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => setShowAB(true)}
                          className="flex items-center gap-2"
                        >
                          <Sparkles className="h-5 w-5" />
                          A/B Test
                        </Button>
                      </div>
                    </div>
                  </div>

                  {currentScript && (
                    <ScriptDisplay
                      script={currentScript}
                      onRegenerate={handleGenerate}
                    />
                  )}
                </motion.div>
              )}

              {activeTab === "saved" && (
                <motion.div
                  key="saved"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <SavedScripts />
                </motion.div>
              )}

              {activeTab === "templates" && (
                <motion.div
                  key="templates"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <TemplatesLibrary
                    onSelectTemplate={handleSelectTemplate}
                    selectedPlatform={platform}
                  />
                </motion.div>
              )}

              {activeTab === "stats" && (
                <motion.div
                  key="stats"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Stats />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Modals */}
      <AnimatePresence>
        {showBatch && (
          <BatchGenerator
            topic={topic || "sample topic"}
            platform={platform}
            tone={tone}
            onClose={() => setShowBatch(false)}
          />
        )}

        {showAB && (
          <ABTesting
            topic={topic || "sample topic"}
            platform={platform}
            onClose={() => setShowAB(false)}
          />
        )}

        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-zinc-200 dark:border-zinc-700">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Keyboard className="h-5 w-5 text-violet-600" />
                  Keyboard Shortcuts
                </h2>
                <Button variant="ghost" size="sm" onClick={() => setShowHelp(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700 dark:text-zinc-300">Generate script</span>
                  <kbd className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                    ⌘ + Enter
                  </kbd>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700 dark:text-zinc-300">Switch to Saved</span>
                  <kbd className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                    ⌘ + 1
                  </kbd>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700 dark:text-zinc-300">Switch to Templates</span>
                  <kbd className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                    ⌘ + 2
                  </kbd>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700 dark:text-zinc-300">Switch to Stats</span>
                  <kbd className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono">
                    ⌘ + 3
                  </kbd>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {isPlaying && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          <div className="absolute inset-0 bg-violet-500/10 backdrop-blur-sm" />
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ScriptProvider>
          <AppContent />
        </ScriptProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
