'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { apiRequest } from '@/lib/akademi/apiClient';
import {
  Bell,
  Calendar,
  Download,
  Lock,
  Play,
  Trash2,
  Unlock,
  UserMinus,
  Users,
  X
} from 'lucide-react';

interface AttendancePayload {
  sessions: any[];
  selectedSessionId: string | null;
  attendees: any[];
  absentStudents: any[];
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

function AttendanceListsView({
  attendees,
  absentStudents,
  busy,
  onRemoveRecord
}: {
  attendees: any[];
  absentStudents: any[];
  busy: boolean;
  onRemoveRecord: (recordId: string, fullName: string) => void;
}) {
  const [tab, setTab] = useState<'present' | 'absent'>('present');

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('present')}
          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
            tab === 'present'
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
          }`}
        >
          Gelenler ({attendees.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('absent')}
          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
            tab === 'absent'
              ? 'bg-amber-500 text-slate-950 border-amber-500'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
          }`}
        >
          Kalanlar / Gelmeyenler ({absentStudents.length})
        </button>
      </div>

      {tab === 'present' ? (
        attendees.length === 0 ? (
          <p className="text-xs text-slate-500 py-2">
            Bu yoklama oturumuna henüz katılan öğrenci yok.
          </p>
        ) : (
          <div className="overflow-x-auto max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-extrabold border-b border-slate-200 sticky top-0">
                <tr>
                  <th className="px-3 py-2 w-10">#</th>
                  <th className="px-3 py-2">Okul No</th>
                  <th className="px-3 py-2">Ad Soyad</th>
                  <th className="px-3 py-2">Grup</th>
                  <th className="px-3 py-2">Saat</th>
                  <th className="px-3 py-2 text-right">İşlem</th>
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
                    <td className="px-3 py-2 text-slate-600">{row.groupKey}</td>
                    <td className="px-3 py-2 font-mono text-slate-500">
                      {new Date(row.checkedInAt).toLocaleTimeString('tr-TR', {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onRemoveRecord(row.id, row.fullName)}
                        title="Yoklamadan Çıkar"
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 px-2 py-1 text-[11px] font-bold text-rose-700 disabled:opacity-50"
                      >
                        <UserMinus className="h-3 w-3" /> Çıkar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : absentStudents.length === 0 ? (
        <p className="text-xs font-semibold text-emerald-700 py-2">
          Harika! Hedef gruptaki tüm öğrenciler yoklamaya katıldı.
        </p>
      ) : (
        <div className="overflow-x-auto max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-amber-50 text-amber-950 font-extrabold border-b border-amber-200 sticky top-0">
              <tr>
                <th className="px-3 py-2 w-10">#</th>
                <th className="px-3 py-2">Okul No</th>
                <th className="px-3 py-2">Ad Soyad</th>
                <th className="px-3 py-2">Grup</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {absentStudents.map((row) => (
                <tr key={row.studentId} className="hover:bg-slate-50">
                  <td className="px-3 py-2 font-extrabold text-amber-700">
                    {row.orderNumber}
                  </td>
                  <td className="px-3 py-2 font-mono font-semibold text-slate-700">
                    {row.studentNumber}
                  </td>
                  <td className="px-3 py-2 font-bold text-slate-900">
                    {row.fullName}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{row.groupKey}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/**
 * Shown on the main Admin screen ONLY while an attendance session is OPEN.
 * Automatically disappears when closed (remains accessible inside the Yoklama popup).
 */
export function AdminAttendanceLiveBanner({
  courseCode,
  refreshSignal,
  onOpenModal
}: {
  courseCode: string;
  refreshSignal: number;
  onOpenModal: () => void;
}) {
  const [data, setData] = useState<AttendancePayload | null>(null);
  const [busy, setBusy] = useState(false);

  const loadOpen = useCallback(async () => {
    try {
      const res = await apiRequest<AttendancePayload>(
        `/api/akademi/admin/attendance?course=${encodeURIComponent(courseCode)}`
      );
      setData(res);
    } catch {
      // ignore
    }
  }, [courseCode]);

  useEffect(() => {
    loadOpen();
  }, [loadOpen, refreshSignal]);

  const openSession = (data?.sessions || []).find((s) => s.status === 'OPEN');

  useEffect(() => {
    if (!openSession) return;
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      loadOpen();
    }, 3500);
    return () => clearInterval(timer);
  }, [openSession, loadOpen]);

  if (!openSession || !data) return null;

  const handleClose = async () => {
    setBusy(true);
    try {
      await apiRequest('/api/akademi/admin/attendance', {
        method: 'POST',
        body: JSON.stringify({
          courseCode,
          action: 'CLOSE',
          sessionId: openSession.id
        })
      });
      await loadOpen();
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveRecord = async (recordId: string, fullName: string) => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`${fullName} adlı öğrenciyi yoklamadan çıkarmak istiyor musunuz?`)
    ) {
      return;
    }
    setBusy(true);
    try {
      await apiRequest('/api/akademi/admin/attendance', {
        method: 'POST',
        body: JSON.stringify({
          courseCode,
          action: 'REMOVE_RECORD',
          recordId
        })
      });
      await loadOpen();
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-3xl border-2 border-emerald-400 bg-emerald-50/60 p-4 sm:p-5 shadow-sm space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Bell className="h-5 w-5 text-emerald-700 animate-bounce" />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-emerald-950">
                Canlı Yoklama Açık: {openSession.title}
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">
                {data.attendees.length} Gelen · {data.absentStudents.length} Kalan
              </span>
            </div>
            <p className="text-xs text-emerald-900/80">
              {new Date(openSession.sessionDate).toLocaleDateString('tr-TR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}{' '}
              · Grup: {openSession.targetGroup === 'ALL' ? 'Tümü' : openSession.targetGroup}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenModal}
            className="rounded-xl border border-emerald-300 bg-white hover:bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-900"
          >
            Tüm Haftalar
          </button>
          <a
            href={`/api/akademi/admin/attendance/export?sessionId=${encodeURIComponent(
              openSession.id
            )}`}
            download
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1B38] hover:bg-slate-800 px-3 py-1.5 text-xs font-bold text-[#F5A000]"
          >
            <Download className="h-3.5 w-3.5" /> CSV İndir
          </a>
          <button
            type="button"
            disabled={busy}
            onClick={handleClose}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold text-slate-950"
          >
            <Lock className="h-3.5 w-3.5" /> Yoklamayı Kapat
          </button>
        </div>
      </div>

      <AttendanceListsView
        attendees={data.attendees}
        absentStudents={data.absentStudents}
        busy={busy}
        onRemoveRecord={handleRemoveRecord}
      />
    </section>
  );
}

/**
 * Full Attendance Popup Modal opened from the Admin navbar "Yoklama" button.
 */
export function AdminAttendanceModal({
  open,
  courseCode,
  onClose,
  onChanged
}: {
  open: boolean;
  courseCode: string;
  onClose: () => void;
  onChanged: () => void;
}) {
  const [data, setData] = useState<AttendancePayload | null>(null);
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
  const [weekOrder, setWeekOrder] = useState<number>(1);
  const [targetGroup, setTargetGroup] = useState<string>('ALL');
  const [busy, setBusy] = useState(false);

  const loadAttendance = useCallback(
    async (sid?: string | null) => {
      try {
        const qs = sid ? `&sessionId=${encodeURIComponent(sid)}` : '';
        const res = await apiRequest<AttendancePayload>(
          `/api/akademi/admin/attendance?course=${encodeURIComponent(courseCode)}${qs}`
        );
        setData(res);
        setSelectedSessionId(res.selectedSessionId || null);
      } catch {
        // ignore
      }
    },
    [courseCode]
  );

  useEffect(() => {
    if (!open) return;
    loadAttendance(selectedSessionId);
  }, [open, courseCode]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!open) return null;

  const sessions = data?.sessions || [];
  const selectedSession =
    sessions.find((s) => s.id === selectedSessionId) || null;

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
      onChanged();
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
      !window.confirm('Bu yoklama oturumunu ve tüm kayıtlarını silmek istediğinize emin misiniz?')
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
      onChanged();
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveRecord = async (recordId: string, fullName: string) => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm(`${fullName} adlı öğrenciyi yoklamadan çıkarmak istiyor musunuz?`)
    ) {
      return;
    }
    setBusy(true);
    try {
      await apiRequest('/api/akademi/admin/attendance', {
        method: 'POST',
        body: JSON.stringify({
          courseCode,
          action: 'REMOVE_RECORD',
          recordId
        })
      });
      await loadAttendance(selectedSessionId);
      onChanged();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[88vh] rounded-3xl border-2 border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-[#1E1B38] text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-[#F5A000]" />
            <div>
              <h2 className="text-base font-extrabold">
                Haftalık Yoklama Yönetimi &amp; Geçmiş Listeler
              </h2>
              <p className="text-xs text-slate-300">
                Hafta seçerek gelen/kalan öğrencileri görüntüleyebilir, CSV indirebilir veya yoklamayı yeniden açabilirsiniz.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Open New Week Attendance */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-extrabold text-slate-800">
              Yeni Yoklama Başlat:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={weekOrder}
                onChange={(e) => setWeekOrder(Number(e.target.value))}
                className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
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
                className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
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

          {/* Week / Session Picker */}
          {sessions.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-6">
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
                        : 'border-slate-200 bg-white hover:bg-slate-50'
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
                      <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <Calendar className="h-3 w-3" />
                        <span>
                          {new Date(s.sessionDate).toLocaleDateString('tr-TR')}
                        </span>
                        <span>·</span>
                        <span>
                          {s.targetGroup === 'ALL' ? 'Tümü' : s.targetGroup}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-xs font-extrabold text-slate-800 shrink-0">
                      <Users className="h-3.5 w-3.5 text-emerald-600" />
                      {s.attendeeCount}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected Session Details */}
          {selectedSession && data && (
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
                    Gelen: <strong>{data.attendees.length}</strong> · Kalan:{' '}
                    <strong>{data.absentStudents.length}</strong>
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

              <AttendanceListsView
                attendees={data.attendees}
                absentStudents={data.absentStudents}
                busy={busy}
                onRemoveRecord={handleRemoveRecord}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
