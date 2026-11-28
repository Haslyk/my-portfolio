'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface LiveQuizNavButtonProps {
  courseCode: 'ag-temelleri' | 'pc-donanimi' | 'gorsel-programlama';
}

export function LiveQuizNavButton({ courseCode }: LiveQuizNavButtonProps) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkQuiz = async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const res = await fetch(
          `/api/akademi/live-quiz/status?course=${encodeURIComponent(courseCode)}`,
          { credentials: 'include' }
        );
        if (!res.ok) return;
        const data = await res.json();
        if (mounted) setIsActive(Boolean(data?.active));
      } catch {
        // ignore network hiccup
      }
    };

    checkQuiz();
    const timer = setInterval(checkQuiz, 8000);
    const onVisibility = () => {
      if (!document.hidden) checkQuiz();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      mounted = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [courseCode]);

  if (!isActive) {
    return (
      <button
        type="button"
        disabled
        title="Bu ders için şu an aktif bir bilgi yarışması yok"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 text-slate-400 border border-white/10 text-xs sm:text-sm font-bold cursor-not-allowed opacity-65"
      >
        <Zap className="w-4 h-4 shrink-0" />
        <span>Bilgi Yarışması</span>
      </button>
    );
  }

  return (
    <motion.div
      animate={{
        rotate: [0, -3, 3, -3, 3, 0],
        scale: [1, 1.05, 1]
      }}
      transition={{
        duration: 0.55,
        repeat: Infinity,
        repeatDelay: 1.2
      }}
    >
      <Link
        href={`/akademi/yarisma?course=${encodeURIComponent(courseCode)}`}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white border border-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.6)] text-xs sm:text-sm font-extrabold transition"
      >
        <Zap className="w-4 h-4 shrink-0 animate-pulse" />
        <span>Bilgi Yarışması</span>
      </Link>
    </motion.div>
  );
}
