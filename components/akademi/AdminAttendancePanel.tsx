'use client';

import React, { useEffect, useState } from 'react';
import { apiRequest } from '@/lib/akademi/apiClient';
import {
  Bell,
  Calendar,
  Download,
  Lock,
  Play,
  Trash2,
  Unlock,
  Users
} from 'lucide-react';

interface AdminAttendancePanelProps {
  courseCode: string;
}

const GROUP_OPTIONS = [
  { value: 'ALL', label: 'Tüm Sınıflar' },
  { value: '1', label: '1. Sınıf' },
  { value: '2', label: '2. Sınıf' },
  { value: '1-A', label: '1-A' },
  { value: '1-B', label: '1-B' },
  { value: '2-A', label: '2-A' },
  { value: '2-B', label: '2-B' }
];

export function AdminAttendancePanel({ courseCode }: AdminAttendancePanelProps) {
  const [sessions, setSessions] = useState<any[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [attendees, setAttendees] = useState<any[]>([]);
  const [weekOrder, setWeekOrder] = useState<number>(1);
  const [targetGroup, setTargetGroup] = useState<string>('ALL');
  const [busy, setBusy] = useState(false);

  const loadAttendance = async (sid?: string | null) => {
    try {
      const qs = sid
        ? `&sessionId=${encodeURIComponent(sid)}`
        : '';
      const res = await apiRequest<{
        sessions: any[];
        selectedSessionId: string | null;
        attendees: any[];
      }>(`/api/akademi/admin/attendance?course=${encodeURIComponent(courseCode)}${qs}`);
      setSessions(res.sessions || []);
      setSelectedSessionId(res.selectedSessionId || null);
      setAttendees(res.attendees || []);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    setSelectedSessionId(null);
    loadAttendance(null);
  }, [courseCode]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectedSession =
    sessions.find((s) => s.id === selectedSessionId) || null;
  const hasOpenSession = sessions.some((s) => s.status === 'OPEN');

  useEffect(() => {
    if (!hasOpenSession) return;
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      loadAttendance(selectedSessionId);
    }, 4000);
    return () => clearInterval(timer);
  }, [courseCode, selectedSessionId, hasOpenSession]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleOpenNew = async () => {
    setBusy(true);
    try {
      const res = await apiRequest<{ ok: boolean; session: any }>(
        '/api/akademi/admin/attendance',
        {
          method: 'POST',
          body: JSON.stringify({
            courseCode,
            action: 'OPEN',
            weekOrder,
            targetGroup
          })
        }
      );
      await loadAttendance(res?.session?.id || null);
    } finally {
      setBusy(false);
    }
  };

  const handleSessionAction = async (
    action: 'CLOSE' | 'REOPEN' | 'DELETE',
    sessionId: string
  ) => {
    if (
      action === 'DELETE' &&
      typeof window !== 'undefined' &&
      !window.confirm('Bu yoklama oturumunu ve katılım kayıtlarını silmek istediğinize emin misiniz?')
    ) {
      return;
    }
    setBusy(true);
    try {
      await apiRequest('/api/akademi/admin/attendance', {
        method: 'POST',
        body: JSON.stringify({ courseCode, action, sessionId })
      });
      await loadAttendance(action === 'DELETE' ? null : sessionId);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-4">
      {/* Header & Quick Open Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Bell className="h-5 w-5 text-emerald-600" />
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Haftalık Yoklama Yönetimi
            </h3>
            <p className="text-xs text-slate-500">
              Yoklama açıldığında öğrencilerin üst menüsünde zil çalar; katılanlar numaralı liste olarak burada görünür.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={weekOrder}
            onChange={(e) => setWeekOrder(Number(e.target.value))}
            className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
          >
            {Array.from({ length: 14 }, (_, i) => i + 1).map((w) => (
              <option key={w} value={w}>
                {w}. Hafta
              </option>
            ))}
          </select>

          <select
            value={targetGroup}
            onChange={(e) => setTargetGroup(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
          >
            {GROUP_OPTIONS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={busy}
            onClick={handleOpenNew}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-extrabold text-white transition disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" /> Yoklamayı Aç
          </button>
        </div>
      </div>

      {/* Saved Weekly Sessions Tabs */}
      {sessions.length === 0 ? (
        <p className="text-xs text-slate-500">
          Bu ders için henüz açılmış bir yoklama oturumu yok.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {sessions.map((s) => {
            const isSelected = s.id === selectedSessionId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => loadAttendance(s.id)}
                className={`rounded-xl border p-3 text-left transition flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/70'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                    <span>{s.title}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        s.status === 'OPEN'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {s.status === 'OPEN' ? 'Açık' : 'Kapalı'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(s.sessionDate).toLocaleDateString('tr-TR')}
                    </span>
                    <span>·</span>
                    <span>
                      {s.targetGroup === 'ALL' ? 'Tümü' : s.targetGroup}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2 py-1 text-xs font-extrabold text-slate-800 shrink-0">
                  <Users className="h-3.5 w-3.5 text-emerald-600" />
                  {s.attendeeCount}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Selected Session Numbered Attendance List & CSV Export */}
      {selectedSession && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-extrabold text-slate-900">
                {selectedSession.title} ·{' '}
                {new Date(selectedSession.sessionDate).toLocaleDateString(
                  'tr-TR',
                  { day: 'numeric', month: 'long', year: 'numeric' }
                )}
              </div>
              <div className="text-xs text-slate-600">
                Toplam Katılımcı: <strong>{attendees.length}</strong> öğrenci
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedSession.status === 'OPEN' ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    handleSessionAction('CLOSE', selectedSession.id)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950"
                >
                  <Lock className="h-3.5 w-3.5" /> Yoklamayı Kapat
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    handleSessionAction('REOPEN', selectedSession.id)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white"
                >
                  <Unlock className="h-3.5 w-3.5" /> Yeniden Aç
                </button>
              )}

              <a
                href={`/api/akademi/admin/attendance/export?sessionId=${encodeURIComponent(
                  selectedSession.id
                )}`}
                download
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1B38] hover:bg-slate-800 px-3 py-1.5 text-xs font-bold text-[#F5A000]"
              >
                <Download className="h-3.5 w-3.5" /> CSV İndir
              </a>

              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  handleSessionAction('DELETE', selectedSession.id)
                }
                className="inline-flex items-center gap-1 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 px-2.5 py-1.5 text-xs font-bold text-rose-800"
              >
                <Trash2 className="h-3.5 w-3.5" /> Sil
              </button>
            </div>
          </div>

          {attendees.length === 0 ? (
            <p className="text-xs text-slate-500 py-2">
              Bu yoklama oturumuna henüz katılan öğrenci yok.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2 w-12">#</th>
                    <th className="px-3 py-2">Okul No</th>
                    <th className="px-3 py-2">Ad Soyad</th>
                    <th className="px-3 py-2">Sınıf / Şube</th>
                    <th className="px-3 py-2">Katılım Saati</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {attendees.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <td className="px-3 py-2 font-extrabold text-emerald-700">
                        {row.orderNumber}
                      </td>
                      <td className="px-3 py-2 font-mono font-semibold text-slate-700">
                        {row.studentNumber}
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-900">
                        {row.fullName}
                      </td>
                      <td className="px-3 py-2 text-slate-600">
                        {row.groupKey}
                      </td>
                      <td className="px-3 py-2 font-mono text-slate-500">
                        {new Date(row.checkedInAt).toLocaleTimeString('tr-TR', {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit'
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
