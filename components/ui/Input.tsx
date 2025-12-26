import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className, label, error, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full px-4 py-2 rounded-lg border-2",
          "bg-white dark:bg-zinc-900",
          "text-zinc-900 dark:text-zinc-100",
          "border-zinc-300 dark:border-zinc-700",
          "focus:border-violet-500 dark:focus:border-violet-500",
          "focus:outline-none focus:ring-2 focus:ring-violet-500/20",
          "placeholder:text-zinc-400 dark:placeholder:text-zinc-600",
          "transition-all duration-200",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
