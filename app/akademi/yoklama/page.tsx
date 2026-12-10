'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bell,
  Calendar,
  CheckCircle2,
  Loader2,
  UserCheck
} from 'lucide-react';
import { apiFetch } from '@/lib/akademi/pc-donanimi/api';

function YoklamaContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseCode = searchParams.get('course') || 'ag-temelleri';

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [student, setStudent] = useState<any>(null);
  const [statusData, setStatusData] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const courseLabel =
    courseCode === 'pc-donanimi'
      ? 'Bilgisayar Donanımı'
      : courseCode === 'gorsel-programlama'
      ? 'Görsel Programlama'
      : 'Ağ Temelleri';

  const loadData = async () => {
    try {
      const [meRes, attRes] = await Promise.all([
        apiFetch<{ student: any }>('/api/akademi/student/me'),
        apiFetch<any>(
          `/api/akademi/attendance/status?course=${encodeURIComponent(courseCode)}`
        )
      ]);
      setStudent(meRes.student);
      setStatusData(attRes);
      setErrorMsg(null);
    } catch (err: any) {
      if (err?.status === 401) {
        router.replace('/akademi');
        return;
      }
      setErrorMsg(err?.message || 'Yoklama bilgisi yüklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    loadData();
  }, [courseCode]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleConfirm = async () => {
    if (!statusData?.session?.id || submitting) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      await apiFetch('/api/akademi/attendance/check-in', {
        method: 'POST',
        body: JSON.stringify({ sessionId: statusData.session.id })
      });
      await loadData();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Yoklama onaylanamadı.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900 px-4 py-3.5">
        <div className="mx-auto max-w-2xl flex items-center justify-between">
          <Link
            href={`/akademi/${courseCode}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Derse Dön
          </Link>
          <span className="text-xs font-bold text-slate-400">{courseLabel}</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        {loading ? (
          <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
        ) : !statusData?.active ? (
          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center space-y-4">
            <Bell className="h-10 w-10 text-slate-500 mx-auto" />
            <h1 className="text-xl font-extrabold text-white">
              Şu An Açık Yoklama Yok
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Öğretmeniniz yoklamayı başlattığında ders ekranınızdaki zil
              çalmaya başlayacaktır.
            </p>
            <Link
              href={`/akademi/${courseCode}`}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 transition"
            >
              Derse Geri Dön
            </Link>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8 space-y-6 shadow-xl"
          >
            <div className="text-center space-y-2">
              <div
                className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
                  statusData.alreadyCheckedIn
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                }`}
              >
                {statusData.alreadyCheckedIn ? (
                  <CheckCircle2 className="h-8 w-8" />
                ) : (
                  <Bell className="h-8 w-8 animate-bounce" />
                )}
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                {courseLabel} · {statusData.session.weekOrder}. Hafta
              </div>
              <h1 className="text-2xl font-black text-white">
                {statusData.alreadyCheckedIn
                  ? 'Yoklamanız Alındı!'
                  : 'Ders Yoklaması Onayı'}
              </h1>
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                <span>
                  {new Date(statusData.session.sessionDate).toLocaleDateString(
                    'tr-TR',
                    {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    }
                  )}
                </span>
              </div>
            </div>

            {student && (
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Ad Soyad:</span>
                  <span className="font-bold text-white">
                    {student.firstName} {student.lastName}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Okul Numarası:</span>
                  <span className="font-mono font-bold text-teal-300">
                    {student.studentNumber}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Sınıf / Grup:</span>
                  <span className="font-bold text-white">
                    {student.classLevel ?? 2}. Sınıf - {student.section || 'A'}{' '}
                    Grubu
                  </span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-950/50 p-3 text-xs text-rose-200">
                {errorMsg}
              </div>
            )}

            {statusData.alreadyCheckedIn ? (
              <div className="space-y-3 text-center">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/40 p-3 text-xs text-emerald-200 font-semibold">
                  Katılımınız saat{' '}
                  <strong>
                    {new Date(statusData.checkedInAt).toLocaleTimeString(
                      'tr-TR',
                      { hour: '2-digit', minute: '2-digit' }
                    )}
                  </strong>{' '}
                  itibarıyla öğretmen listesine eklendi.
                </div>
                <Link
                  href={`/akademi/${courseCode}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-400 px-5 py-3 text-sm font-extrabold text-slate-950 transition"
                >
                  Derse Dön
                </Link>
              </div>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirm}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition disabled:opacity-50"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UserCheck className="h-5 w-5" />
                )}
                <span>Yoklamaya Katıl ve Onayla</span>
              </button>
            )}
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default function YoklamaPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
        </div>
      }
    >
      <YoklamaContent />
    </Suspense>
  );
}
