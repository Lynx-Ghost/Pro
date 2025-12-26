"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Script, Platform, Tone, SavedScript, GenerationStats, ChatMessage } from "@/types";

interface ScriptContextType {
  scripts: SavedScript[];
  currentScript: Script | null;
  chatHistory: ChatMessage[];
  stats: GenerationStats;
  addScript: (script: Omit<SavedScript, "id" | "createdAt">) => void;
  updateScript: (id: string, updates: Partial<SavedScript>) => void;
  deleteScript: (id: string) => void;
  toggleFavorite: (id: string) => void;
  setCurrentScript: (script: Script | null) => void;
  addToChat: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  clearChat: () => void;
  searchScripts: (query: string, tags?: string[]) => SavedScript[];
  getScriptsByTag: (tag: string) => SavedScript[];
  generateScript: (topic: string, platform: Platform, tone: Tone) => Promise<Script>;
}

const ScriptContext = createContext<ScriptContextType | undefined>(undefined);

const STORAGE_KEY_SCRIPTS = "saved_scripts";
const STORAGE_KEY_CHAT = "chat_history";
const STORAGE_KEY_STATS = "generation_stats";

export function ScriptProvider({ children }: { children: React.ReactNode }) {
  const [scripts, setScripts] = useState<SavedScript[]>([]);
  const [currentScript, setCurrentScript] = useState<Script | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [stats, setStats] = useState<GenerationStats>({
    totalScripts: 0,
    mostUsedPlatform: "youtube",
    favoriteTone: "casual",
    weeklyCount: 0,
  });

  // Load from localStorage on mount
  useEffect(() => {
    const savedScripts = localStorage.getItem(STORAGE_KEY_SCRIPTS);
    const savedChat = localStorage.getItem(STORAGE_KEY_CHAT);
    const savedStats = localStorage.getItem(STORAGE_KEY_STATS);

    if (savedScripts) {
      const parsed = JSON.parse(savedScripts);
      setScripts(parsed.map((s: any) => ({ ...s, createdAt: new Date(s.createdAt) })));
    }
    if (savedChat) {
      const parsed = JSON.parse(savedChat);
      setChatHistory(parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })));
    }
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SCRIPTS, JSON.stringify(scripts));
  }, [scripts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CHAT, JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
  }, [stats]);

  const addScript = useCallback((script: Omit<SavedScript, "id" | "createdAt">) => {
    const newScript: SavedScript = {
      ...script,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      wordCount: script.content.split(/\s+/).length,
      duration: calculateDuration(script.platform, script.content.length),
    };
    setScripts((prev) => [newScript, ...prev]);

    // Update stats
    setStats((prev) => ({
      ...prev,
      totalScripts: prev.totalScripts + 1,
      weeklyCount: prev.weeklyCount + 1,
    }));

    return newScript;
  }, []);

  const updateScript = useCallback((id: string, updates: Partial<SavedScript>) => {
    setScripts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  }, []);

  const deleteScript = useCallback((id: string) => {
    setScripts((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setScripts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isFavorite: !s.isFavorite } : s))
    );
  }, []);

  const addToChat = useCallback((message: Omit<ChatMessage, "id" | "timestamp">) => {
    const newMessage: ChatMessage = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setChatHistory((prev) => [...prev, newMessage]);
  }, []);

  const clearChat = useCallback(() => {
    setChatHistory([]);
  }, []);

  const searchScripts = useCallback((query: string, tags?: string[]) => {
    const lowercaseQuery = query.toLowerCase();
    return scripts.filter((script) => {
      const matchesQuery =
        script.topic.toLowerCase().includes(lowercaseQuery) ||
        script.content.toLowerCase().includes(lowercaseQuery);
      const matchesTags =
        !tags || tags.length === 0 || tags.some((tag) => script.tags.includes(tag));
      return matchesQuery && matchesTags;
    });
  }, [scripts]);

  const getScriptsByTag = useCallback((tag: string) => {
    return scripts.filter((script) => script.tags.includes(tag));
  }, [scripts]);

  const generateScript = useCallback(async (
    topic: string,
    platform: Platform,
    tone: Tone
  ): Promise<Script> => {
    // Simulate AI generation with a realistic delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const generatedContent = generateContentBasedOnPlatform(topic, platform, tone);

    const script: Script = {
      id: crypto.randomUUID(),
      content: generatedContent,
      platform,
      tone,
      topic,
      createdAt: new Date(),
      tags: getDefaultTags(platform, tone),
      isFavorite: false,
      wordCount: generatedContent.split(/\s+/).length,
      duration: calculateDuration(platform, generatedContent.length),
    };

    setCurrentScript(script);

    // Update most used platform
    setStats((prev) => {
      const platformCount = scripts.filter((s) => s.platform === platform).length + 1;
      const counts = getPlatformCounts(scripts, platform);
      const currentMaxCount = Math.max(...Object.values(counts));

      if (platformCount >= currentMaxCount) {
        return { ...prev, mostUsedPlatform: platform };
      }
      return prev;
    });

    return script;
  }, [scripts]);

  return (
    <ScriptContext.Provider
      value={{
        scripts,
        currentScript,
        chatHistory,
        stats,
        addScript,
        updateScript,
        deleteScript,
        toggleFavorite,
        setCurrentScript,
        addToChat,
        clearChat,
        searchScripts,
        getScriptsByTag,
        generateScript,
      }}
    >
      {children}
    </ScriptContext.Provider>
  );
}

export function useScripts() {
  const context = useContext(ScriptContext);
  if (!context) {
    throw new Error("useScripts must be used within a ScriptProvider");
  }
  return context;
}

// Helper functions
function generateContentBasedOnPlatform(topic: string, platform: Platform, tone: Tone): string {
  const baseContent = getPlatformTemplate(topic, platform);
  const toneNote = getToneModifier(tone);
  return baseContent + toneNote;
}

function getPlatformTemplate(topic: string, platform: Platform): string {
  const templates: Record<Platform, string> = {
    youtube: `[YouTube Script: ${topic}]

Hook (0-10s):
"Hey everyone! Today I'm going to show you something incredible about ${topic}..."

Intro (10-30s):
Welcome viewers and briefly explain what they'll learn. Build anticipation with a preview.

Main Content (30s-2min):
Break down ${topic} into 3 key points:

1. First, let's talk about the basics...
   [Include examples and visual references]

2. Now, here's where it gets interesting...
   [Add storytelling element]

3. Finally, the most important thing to remember...
   [Call to action or key takeaway]

Outro:
"If you found this helpful, smash that like button and subscribe for more content like this! Drop a comment below and let me know what you think about ${topic}. Until next time!"`,
    tiktok: `[TikTok Script: ${topic}]

[0-3 seconds - Hook]
POV: You just discovered ${topic} and it's going to change everything 💥

[3-15 seconds - Main Content]
Here's the tea ☕️ ${topic} is actually [key insight]

Watch this: [demonstrate/tell the story]

[15-30 seconds - Key Point]
Most people don't know this but [surprising fact]

[30-45 seconds - Call to Action]
Comment "${topic.split(' ')[0]}" below if you want Part 2! 👇

[45-60 seconds - Outro]
Follow for more [relevant category] tips! ✨`,

    instagram: `[Instagram Reel Script: ${topic}]

🎬 Hook (0-3s)
"Stop scrolling! This ${topic} hack is a game-changer"

✨ Main Content (3-30s)
[Visual demonstration]

Caption:
${topic} is something everyone needs to know about! 👇

• Point 1
• Point 2
• Point 3

🔥 Key takeaway

📌 Save this for later!

#${topic.replace(/\s+/g, '')} #tips #viral #fyp`,

    twitter: `[Twitter/X Thread: ${topic}]

1/ ${topic} is more important than you think. Here's why 🧵

2/ Most people get this wrong...

3/ [Key insight 1 with data]

4/ [Key insight 2 with example]

5/ The bottom line: [summary]

6/ [Final call to action]`,

    linkedin: `[LinkedIn Post: ${topic}]

${topic}: Here's what I learned...

The problem most professionals face is [challenge].

After 10 years in this field, I've discovered [insight].

Here are 3 key takeaways:

1. [First point with specific example]

2. [Second point with actionable tip]

3. [Third point with future outlook]

The future of ${topic} is [prediction].

What's your experience with ${topic}? Share in the comments.

#${topic.replace(/\s+/g, '')} #ProfessionalDevelopment #Growth`,

    facebook: `[Facebook Post: ${topic}]

Hey friends! 👋

I wanted to share something exciting about ${topic}...

[Personal story or experience]

The thing is, most people don't realize [insight].

Here's what I learned:

✅ [First takeaway]
✅ [Second takeaway]
✅ [Third takeaway]

If this resonates with you, share it with someone who needs to hear this!

What are your thoughts on ${topic}? Let me know in the comments! 💬`,

    pinterest: `[Pinterest Pin Description: ${topic}]

${topic}: The Ultimate Guide

Discover everything you need to know about ${topic}

📌 What's inside:
• Step-by-step instructions
• Expert tips and tricks
• Common mistakes to avoid
• Bonus resources

Perfect for beginners and experts alike!

Save this pin for later and share with friends who love ${topic} 📌

#${topic.replace(/\s+/g, '')} #DIY #Tips #Guide #Inspiration`,

    snapchat: `[Snapchat Story: ${topic}]

👻 Snap 1 (Hook):
"OMG you need to see this ${topic} thing!"

👻 Snap 2 (Content):
[Demonstrate or show]

👻 Snap 3 (Reveal):
"Can you believe that?!"

👻 Snap 4 (CTA):
"Reply if you want to see more!"

Add: [relevant stickers, filters, music]
Swipe up to learn more!`
  };

  return templates[platform];
}

function getToneModifier(tone: Tone): string {
  const modifiers: Record<Tone, string> = {
    professional: "\n\nNote: Keep it polished and data-driven.",
    casual: "\n\nNote: Be conversational and relatable.",
    humorous: "\n\nNote: Add jokes and light-hearted moments.",
    inspirational: "\n\nNote: Include motivating and uplifting language.",
    educational: "\n\nNote: Focus on clear explanations and learning.",
    dramatic: "\n\nNote: Build tension and emotional engagement.",
    suspenseful: "\n\nNote: Create mystery and anticipation.",
    minimalist: "\n\nNote: Keep it concise and to the point.",
  };

  return modifiers[tone];
}

function calculateDuration(platform: Platform, charCount: number): number {
  const wordsPerMinute: Record<Platform, number> = {
    youtube: 150,
    tiktok: 180,
    instagram: 160,
    twitter: 140,
    linkedin: 130,
    facebook: 145,
    pinterest: 135,
    snapchat: 170,
  };
  
  const wordCount = charCount / 5; // Rough estimate
  return Math.round((wordCount / wordsPerMinute[platform]) * 60); // Duration in seconds
}

function getDefaultTags(platform: Platform, tone: Tone): string[] {
  const tags = [platform, tone];
  if (tone === "humorous") tags.push("comedy");
  if (tone === "educational") tags.push("tutorial");
  return tags;
}

function getPlatformCounts(scripts: SavedScript[], currentPlatform: Platform): Record<Platform, number> {
  const counts = scripts.reduce((acc, script) => {
    acc[script.platform] = (acc[script.platform] || 0) + 1;
    return acc;
  }, {} as Record<Platform, number>);
  
  counts[currentPlatform] = (counts[currentPlatform] || 0) + 1;
  return counts;
}
