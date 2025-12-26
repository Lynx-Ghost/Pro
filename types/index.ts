export type Platform = 
  | "youtube"
  | "tiktok"
  | "instagram"
  | "twitter"
  | "linkedin"
  | "facebook"
  | "pinterest"
  | "snapchat";

export type Tone = 
  | "professional"
  | "casual"
  | "humorous"
  | "inspirational"
  | "educational"
  | "dramatic"
  | "suspenseful"
  | "minimalist";

export type ExportFormat = "txt" | "md" | "json" | "pdf";

export interface Script {
  id: string;
  content: string;
  platform: Platform;
  tone: Tone;
  topic: string;
  createdAt: Date;
  tags: string[];
  isFavorite: boolean;
  duration?: number;
  wordCount?: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  script?: Script;
}

export interface SavedScript extends Script {
  userId?: string;
}

export interface ScriptTemplate {
  id: string;
  name: string;
  platform: Platform;
  tone: Tone;
  description: string;
  prompt: string;
  category: string;
}

export interface GenerationStats {
  totalScripts: number;
  mostUsedPlatform: Platform;
  favoriteTone: Tone;
  weeklyCount: number;
}

export type TabType = "generate" | "saved" | "templates" | "stats";

export interface ToastAction {
  label: string;
  action: () => void;
}
