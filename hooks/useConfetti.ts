"use client";

import { useRef, useState } from "react";

export function useConfetti() {
  const hasPlayedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const trigger = () => {
    if (hasPlayedRef.current) return;
    hasPlayedRef.current = true;
    setIsPlaying(true);
  };

  return { trigger, isPlaying };
}
