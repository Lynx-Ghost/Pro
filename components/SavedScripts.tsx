"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, Filter, Trash2, Edit, ChevronDown, X } from "lucide-react";
import { useScripts } from "@/context/ScriptContext";
import { ScriptDisplay } from "./ScriptDisplay";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { cn } from "@/lib/utils";

const allTags = ["comedy", "tutorial", "viral", "educational", "trending", "minimalist", "dramatic"];

export function SavedScripts() {
  const { scripts, deleteScript, searchScripts, getScriptsByTag } = useScripts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showFilterPanel, setShowFilterPanel] = useState(false);

  const filteredScripts = React.useMemo(() => {
    let filtered = scripts;

    if (showFavoritesOnly) {
      filtered = filtered.filter((s) => s.isFavorite);
    }

    if (selectedTags.length > 0) {
      filtered = filtered.filter((s) => 
        selectedTags.some(tag => s.tags.includes(tag))
      );
    }

    if (searchQuery) {
      filtered = searchScripts(searchQuery, selectedTags);
    }

    return filtered;
  }, [scripts, searchQuery, selectedTags, showFavoritesOnly, searchScripts]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedTags([]);
    setShowFavoritesOnly(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Saved Scripts
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mt-1">
          Manage your generated scripts and favorites
        </p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
            <Input
              placeholder="Search scripts by topic or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilterPanel(!showFilterPanel)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            Filters
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                showFilterPanel && "rotate-180"
              )}
            />
          </Button>
        </div>

        <AnimatePresence>
          {showFilterPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-700"
            >
              {/* Toggle Favorites */}
              <button
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg transition-colors",
                  showFavoritesOnly
                    ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                    : "bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                )}
              >
                <Star className={cn("h-4 w-4", showFavoritesOnly && "fill-current")} />
                Show favorites only
              </button>

              {/* Tags */}
              <div className="mt-4">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                  Filter by tags:
                </p>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                        selectedTags.includes(tag)
                          ? "bg-violet-600 text-white"
                          : "bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-violet-300 dark:hover:border-violet-600"
                      )}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(searchQuery || selectedTags.length > 0 || showFavoritesOnly) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="mt-4 flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Clear all filters
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Count */}
      <div className="text-sm text-zinc-600 dark:text-zinc-400">
        {filteredScripts.length === 0
          ? "No scripts found"
          : `${filteredScripts.length} script${filteredScripts.length === 1 ? "" : "s"} found`}
      </div>

      {/* Scripts Grid */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredScripts.map((script) => (
            <motion.div
              key={script.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ScriptDisplay script={script} />
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredScripts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 mb-4">
              <Search className="h-8 w-8 text-zinc-400" />
            </div>
            <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">
              No scripts found
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              {scripts.length === 0
                ? "Generate your first script to get started!"
                : "Try adjusting your filters or search terms"}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
