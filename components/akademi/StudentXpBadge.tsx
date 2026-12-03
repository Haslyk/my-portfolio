'use client';

import React, { useEffect, useState } from 'react';
import { Award, Sparkles, Trophy, Zap } from 'lucide-react';
import { apiRequest } from '@/lib/akademi/apiClient';

export interface StudentXpInfo {
  totalXp: number;
  activityXp: number;
  quizXp: number;
  completedActivitiesCount: number;
  quizParticipationsCount: number;
  quizPodiumCount: number;
  level: number;
  title: string;
  currentLevelMinXp: number;
  nextLevelMinXp: number;
  xpIntoLevel: number;
  xpNeededForNext: number;
  progressPercent: number;
}

interface StudentXpBadgeProps {
  variant?: 'pill' | 'card';
  initialXp?: StudentXpInfo | null;
}

export const StudentXpBadge: React.FC<StudentXpBadgeProps> = ({
  variant = 'pill',
  initialXp = null
}) => {
  const [xp, setXp] = useState<StudentXpInfo | null>(initialXp);

  useEffect(() => {
    if (initialXp) {
      setXp(initialXp);
      return;
    }
    let mounted = true;
    apiRequest<{ student?: { xp?: StudentXpInfo } }>('/api/akademi/student/me')
      .then((res) => {
        if (mounted && res?.student?.xp) {
          setXp(res.student.xp);
        }
      })
      .catch(() => {
        // ignore
      });
    return () => {
      mounted = false;
    };
  }, [initialXp]);

  if (!xp) return null;

  if (variant === 'pill') {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-600 text-slate-100 text-xs font-bold shadow-sm"
        title={`Seviye ${xp.level} (${xp.title}) · Sonraki seviye için ${
          xp.xpNeededForNext - xp.xpIntoLevel
        } XP kaldı (Etkinlik: ${xp.activityXp} XP, Yarışma: ${xp.quizXp} XP)`}
      >
        <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
        <span className="font-extrabold text-amber-300">Sv. {xp.level}</span>
        <span className="hidden md:inline text-slate-300">{xp.title}</span>
        <span className="text-slate-500">·</span>
        <span className="font-mono font-extrabold text-white">{xp.totalXp} XP</span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto rounded-2xl border border-slate-700/80 bg-slate-900/90 p-4 sm:p-5 shadow-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-500 text-slate-950 flex flex-col items-center justify-center shadow-sm shrink-0">
            <span className="text-[10px] font-extrabold uppercase leading-none">
              Seviye
            </span>
            <span className="text-xl font-black leading-tight">{xp.level}</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-extrabold text-white">
                {xp.title}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-800 border border-slate-600 text-amber-300 text-xs font-extrabold">
                <Zap className="w-3 h-3" /> {xp.totalXp} XP
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Sonraki seviyeye{' '}
              <strong className="text-teal-300">
                {xp.xpNeededForNext - xp.xpIntoLevel} XP
              </strong>{' '}
              kaldı ({xp.xpIntoLevel} / {xp.xpNeededForNext} XP)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 font-semibold">
            <Award className="w-3.5 h-3.5 text-teal-400" />
            <span>
              {xp.completedActivitiesCount} Görev ({xp.activityXp} XP)
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {xp.quizParticipationsCount} Yarışma · {xp.quizPodiumCount} Derece (
              {xp.quizXp} XP)
            </span>
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
        <div
          className="h-full rounded-full bg-teal-400 transition-all duration-500"
          style={{ width: `${xp.progressPercent}%` }}
        />
      </div>
    </div>
  );
};
