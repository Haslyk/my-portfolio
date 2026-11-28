'use client';

import React, { useState } from 'react';
import { apiRequest } from '@/lib/akademi/apiClient';
import { Loader2, Play, X, Zap } from 'lucide-react';

interface AdminLiveQuizModalProps {
  open: boolean;
  defaultCourseCode: string;
  onClose: () => void;
  onCreated: (courseCode: string) => void;
}

export function AdminLiveQuizModal({
  open,
  defaultCourseCode,
  onClose,
  onCreated
}: AdminLiveQuizModalProps) {
  const [courseCode, setCourseCode] = useState(defaultCourseCode || 'ag-temelleri');
  const [weekOrder, setWeekOrder] = useState<number>(1);
  const [targetGroup, setTargetGroup] = useState<string>('ALL');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrorMsg(null);
    try {
      await apiRequest('/api/akademi/admin/live-quiz', {
        method: 'POST',
        body: JSON.stringify({
          courseCode,
          action: 'CREATE',
          weekOrder,
          targetGroup
        })
      });
      onCreated(courseCode);
      onClose();
    } catch (err: any) {
      setErrorMsg(err?.message || 'Yarışma başlatılamadı.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-slate-200 bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between bg-[#1E1B38] px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-[#F5A000]" />
            <h2 className="text-base font-extrabold">Yeni Bilgi Yarışması Başlat</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleCreate} className="p-5 space-y-4">
          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ders Seçimi
            </label>
            <select
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#1E1B38] focus:outline-none"
            >
              <option value="ag-temelleri">Ağ Temelleri</option>
              <option value="pc-donanimi">Bilgisayar Donanımı</option>
              <option value="gorsel-programlama">Görsel Programlama</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Hafta / Kapsam
            </label>
            <select
              value={weekOrder}
              onChange={(e) => setWeekOrder(Number(e.target.value))}
              className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#1E1B38] focus:outline-none"
            >
              <option value={1}>Hafta 1 (10 Soru)</option>
              <option value={2}>Hafta 2 (10 Soru)</option>
              <option value={3}>Hafta 3 (10 Soru)</option>
              <option value={4}>Hafta 4 (10 Soru)</option>
              <option value={5}>Hafta 5 (10 Soru)</option>
              <option value={0}>Ders Sonu Genel Özet (10 Soru)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Hangi Sınıf / Gruba Açılsın?
            </label>
            <select
              value={targetGroup}
              onChange={(e) => setTargetGroup(e.target.value)}
              className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#1E1B38] focus:outline-none"
            >
              <option value="ALL">Tüm Sınıflar (1-A, 1-B, 2-A, 2-B)</option>
              <option value="1">1. Sınıf (A ve B Şubesi)</option>
              <option value="2">2. Sınıf (A ve B Şubesi)</option>
              <option value="1-A">1. Sınıf - A Şubesi</option>
              <option value="1-B">1. Sınıf - B Şubesi</option>
              <option value="2-A">2. Sınıf - A Şubesi</option>
              <option value="2-B">2. Sınıf - B Şubesi</option>
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4" />
              )}
              Başlat (Lobiyi Aç)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
