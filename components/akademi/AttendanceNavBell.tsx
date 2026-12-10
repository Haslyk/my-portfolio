'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '@/lib/akademi/pc-donanimi/api';

interface AttendanceNavBellProps {
  courseCode: 'ag-temelleri' | 'pc-donanimi' | 'gorsel-programlama';
}

export function AttendanceNavBell({ courseCode }: AttendanceNavBellProps) {
  const [active, setActive] = useState(false);
  const [alreadyCheckedIn, setAlreadyCheckedIn] = useState(false);

  useEffect(() => {
    let mounted = true;
    const check = async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const res = await apiFetch<{
          active: boolean;
          alreadyCheckedIn?: boolean;
        }>(`/api/akademi/attendance/status?course=${encodeURIComponent(courseCode)}`);
        if (mounted) {
          setActive(Boolean(res.active));
          setAlreadyCheckedIn(Boolean(res.alreadyCheckedIn));
        }
      } catch {
        // ignore
      }
    };

    check();
    const timer = setInterval(check, 12000);
    const onVisible = () => {
      if (!document.hidden) check();
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisible);
    }
    return () => {
      mounted = false;
      clearInterval(timer);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisible);
      }
    };
  }, [courseCode]);

  if (!active) {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs font-bold text-slate-400 cursor-not-allowed select-none"
        title="Şu an açık yoklama bulunmuyor"
      >
        <Bell className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Yoklama</span>
      </span>
    );
  }

  if (alreadyCheckedIn) {
    return (
      <Link
        href={`/akademi/yoklama?course=${encodeURIComponent(courseCode)}`}
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/50 bg-emerald-950/60 px-3 py-2 text-xs font-extrabold text-emerald-200 hover:bg-emerald-900/60 transition"
        title="Yoklamanız alındı"
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
        <span>Yoklama ✓</span>
      </Link>
    );
  }

  return (
    <Link
      href={`/akademi/yoklama?course=${encodeURIComponent(courseCode)}`}
      className="inline-flex items-center gap-1.5 rounded-xl border-2 border-amber-400 bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 shadow-md hover:bg-amber-400 transition"
      title="Yoklama açık! Katılmak için tıklayın"
    >
      <Bell className="h-4 w-4 animate-bounce" />
      <span>Yoklama Açık!</span>
    </Link>
  );
}
