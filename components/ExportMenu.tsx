"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FileText, FileJson, Copy, Mail, File } from "lucide-react";
import { Button } from "./ui/Button";
import { Script } from "@/types";
import { exportAsTxt, exportAsMd, exportAsPdf, exportChatAsJson, copyToClipboard, prepareEmailContent } from "@/lib/export";
import { useToast } from "./ui/Toast";
import { ChatMessage } from "@/types";

interface ExportMenuProps {
  script: Script;
  chatHistory?: ChatMessage[];
  position?: "top" | "bottom" | "right";
}

export function ExportMenu({ script, chatHistory = [], position = "bottom" }: ExportMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { showToast } = useToast();

  const positionClasses = {
    top: "bottom-full mb-2",
    bottom: "top-full mt-2",
    right: "left-full ml-2",
  };

  const handleExportTxt = () => {
    exportAsTxt(script);
    showToast("success", "TXT file downloaded!");
    setIsOpen(false);
  };

  const handleExportMd = () => {
    exportAsMd(script);
    showToast("success", "Markdown file downloaded!");
    setIsOpen(false);
  };

  const handleExportPdf = () => {
    exportAsPdf(script);
    showToast("success", "PDF file downloaded!");
    setIsOpen(false);
  };

  const handleExportJson = () => {
    exportChatAsJson(chatHistory);
    showToast("success", "Chat history exported!");
    setIsOpen(false);
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(script.content);
    if (success) {
      showToast("success", "Copied to clipboard!");
    } else {
      showToast("error", "Failed to copy");
    }
    setIsOpen(false);
  };

  const handleEmail = () => {
    const { subject, body } = prepareEmailContent(script);
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2"
      >
        <Download className="h-4 w-4" />
        Export
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: position === "top" ? 10 : -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: position === "top" ? 10 : -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute ${positionClasses[position]} right-0 z-50 w-56 rounded-lg bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden`}
          >
            <div className="p-1">
              <button
                onClick={handleCopy}
                className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm text-zinc-700 dark:text-zinc-300"
              >
                <Copy className="h-4 w-4 text-zinc-500" />
                <span>Copy to clipboard</span>
              </button>

              <div className="h-px bg-zinc-200 dark:bg-zinc-700 my-1" />

              <button
                onClick={handleExportTxt}
                className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm text-zinc-700 dark:text-zinc-300"
              >
                <FileText className="h-4 w-4 text-blue-500" />
                <span>Export as .txt</span>
              </button>

              <button
                onClick={handleExportMd}
                className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm text-zinc-700 dark:text-zinc-300"
              >
                <File className="h-4 w-4 text-zinc-600" />
                <span>Export as .md</span>
              </button>

              <button
                onClick={handleExportPdf}
                className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm text-zinc-700 dark:text-zinc-300"
              >
                <FileText className="h-4 w-4 text-red-500" />
                <span>Export as PDF</span>
              </button>

              <button
                onClick={handleExportJson}
                className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm text-zinc-700 dark:text-zinc-300"
              >
                <FileJson className="h-4 w-4 text-green-500" />
                <span>Export chat as JSON</span>
              </button>

              <div className="h-px bg-zinc-200 dark:bg-zinc-700 my-1" />

              <button
                onClick={handleEmail}
                className="w-full flex items-center gap-3 px-3 py-2 text-left rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-sm text-zinc-700 dark:text-zinc-300"
              >
                <Mail className="h-4 w-4 text-zinc-500" />
                <span>Email script</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
