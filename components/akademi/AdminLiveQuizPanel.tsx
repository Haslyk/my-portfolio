'use client';

import React, { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/akademi/apiClient';
import {
  Archive,
  CheckCircle2,
  ChevronRight,
  FastForward,
  Flag,
  Lock,
  Play,
  Trash2,
  Trophy,
  Users,
  Zap
} from 'lucide-react';

interface AdminLiveQuizPanelProps {
  courseCode: string;
  onOpenCreateModal?: () => void;
}

export function AdminLiveQuizPanel({
  courseCode,
  onOpenCreateModal
}: AdminLiveQuizPanelProps) {
  const [data, setData] = useState<any>(null);
  const [archiveList, setArchiveList] = useState<any[]>([]);
  const [selectedArchive, setSelectedArchive] = useState<any>(null);
  const [busy, setBusy] = useState(false);

  const loadStatus = async () => {
    try {
      const res = await apiRequest<any>(
        `/api/akademi/live-quiz?course=${encodeURIComponent(courseCode)}`
      );
      setData(res);
    } catch {
      // ignore
    }
  };

  const loadArchive = async () => {
    try {
      const res = await apiRequest<{ sessions: any[] }>(
        `/api/akademi/live-quiz/archive?course=${encodeURIComponent(courseCode)}`
      );
      setArchiveList(res.sessions || []);
    } catch {
      // ignore
    }
  };

  const loadArchiveDetail = async (sessionId: string) => {
    try {
      const res = await apiRequest<{ archive: any }>(
        `/api/akademi/live-quiz/archive?sessionId=${encodeURIComponent(sessionId)}`
      );
      setSelectedArchive(res.archive || null);
    } catch {
      // ignore
    }
  };

  const sessionStatus = data?.session?.status;
  const hasActiveQuiz = Boolean(
    data?.session && sessionStatus && sessionStatus !== 'FINISHED'
  );

  useEffect(() => {
    loadStatus();
    loadArchive();
    setSelectedArchive(null);
  }, [courseCode]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!hasActiveQuiz) return;
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      loadStatus();
    }, 2500);
    return () => clearInterval(timer);
  }, [courseCode, hasActiveQuiz]); // eslint-disable-line react-hooks/exhaustive-deps

  const sendAction = async (
    action:
      | 'CLOSE_LOBBY'
      | 'START_QUESTION'
      | 'SHOW_RESULTS'
      | 'NEXT_QUESTION'
      | 'FINISH'
  ) => {
    setBusy(true);
    try {
      await apiRequest('/api/akademi/admin/live-quiz', {
        method: 'POST',
        body: JSON.stringify({
          courseCode,
          action,
          sessionId: data?.session?.id
        })
      });
      await loadStatus();
      if (action === 'FINISH' || action === 'NEXT_QUESTION') {
        await loadArchive();
      }
    } finally {
      setBusy(false);
    }
  };

  const deleteQuiz = async (targetSessionId: string) => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm(
        'Bu yarışmayı ve tüm katılımcı/cevap kayıtlarını kalıcı olarak silmek istediğinize emin misiniz?'
      )
    ) {
      return;
    }
    setBusy(true);
    try {
      await apiRequest('/api/akademi/admin/live-quiz', {
        method: 'POST',
        body: JSON.stringify({
          courseCode,
          action: 'DELETE',
          sessionId: targetSessionId
        })
      });
      if (selectedArchive?.id === targetSessionId) {
        setSelectedArchive(null);
      }
      await loadStatus();
      await loadArchive();
    } finally {
      setBusy(false);
    }
  };

  const session = data?.session;
  const currentQ = data?.currentQuestion;

  return (
    <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Zap className="h-5 w-5 text-amber-500" />
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Canlı Bilgi Yarışması Yönetimi &amp; Yarışmalar Arşivi
            </h3>
            <p className="text-xs text-slate-500">
              Üst menüdeki &ldquo;Bilgi Yarışması&rdquo; düğmesinden yeni lobi açabilir, aktif yarışmayı ve biten yarışmaları buradan yönetebilirsiniz.
            </p>
          </div>
        </div>

        {onOpenCreateModal && (
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1B38] hover:bg-slate-800 px-3.5 py-2 text-xs font-extrabold text-[#F5A000] transition"
          >
            <Zap className="h-3.5 w-3.5" /> Yeni Yarışma Aç
          </button>
        )}
      </div>

      {/* Active Quiz Controller */}
      {session && session.status !== 'FINISHED' && (
        <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-800">
                <span>{session.title}</span>
                <span className="rounded-full bg-white border border-emerald-300 px-2 py-0.5 text-[11px]">
                  Grup: {session.targetGroup === 'ALL' ? 'Tümü' : session.targetGroup}
                </span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px]">
                  Durum: {session.status}
                </span>
              </div>
              <div className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-3 mt-1">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-4 w-4 text-sky-600" />
                  {session.participantCount} Katılımcı
                </span>
                <span>
                  Soru {session.currentQuestionIndex + 1} / {session.totalQuestions}
                </span>
                <span className="text-emerald-700">
                  Yanıtlayan: {session.answeredCount} / {session.participantCount}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {session.status === 'LOBBY_OPEN' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => sendAction('CLOSE_LOBBY')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
                >
                  <Lock className="h-3.5 w-3.5" /> Girişleri Kapat
                </button>
              )}

              {(session.status === 'LOBBY_CLOSED' ||
                session.status === 'LOBBY_OPEN') && (
                <button
                  type="button"
                  disabled={busy || session.participantCount === 0}
                  onClick={() => sendAction('START_QUESTION')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" /> Yarışı Başlat
                </button>
              )}

              {session.status === 'QUESTION_ACTIVE' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => sendAction('SHOW_RESULTS')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Soruyu Tamamla
                </button>
              )}

              {session.status === 'QUESTION_RESULTS' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => sendAction('NEXT_QUESTION')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700"
                >
                  <FastForward className="h-3.5 w-3.5" />
                  {session.currentQuestionIndex + 1 >= session.totalQuestions
                    ? 'Sonuçları Hesapla'
                    : 'Sonraki Soruya Geç'}
                </button>
              )}

              <button
                type="button"
                disabled={busy}
                onClick={() => sendAction('FINISH')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100"
              >
                <Flag className="h-3.5 w-3.5" /> Yarışmayı Bitir
              </button>

              <button
                type="button"
                disabled={busy}
                onClick={() => deleteQuiz(session.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" /> Sil
              </button>
            </div>
          </div>

          {(data.participants || []).length > 0 &&
            (session.status === 'LOBBY_OPEN' || session.status === 'LOBBY_CLOSED') && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {data.participants.map((p: any) => (
                  <span
                    key={p.studentId}
                    className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                  >
                    {p.displayName}
                  </span>
                ))}
              </div>
            )}

          {currentQ &&
            (session.status === 'QUESTION_ACTIVE' ||
              session.status === 'QUESTION_RESULTS') && (
              <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800">
                <strong>Aktif Soru:</strong> {currentQ.prompt}
              </div>
            )}

          {session.status === 'QUESTION_RESULTS' && (data.top3Fastest || []).length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5" /> En Hızlı 3 Doğru Yanıt
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {data.top3Fastest.map((t: any) => (
                  <div
                    key={t.studentId}
                    className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs flex justify-between font-semibold"
                  >
                    <span>
                      {t.rank}. {t.displayName}
                    </span>
                    <span className="font-mono text-emerald-800">
                      {t.durationFormatted}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Completed Quizzes Archive ("Yarışmalar Alanı") */}
      <div className="border-t border-slate-200 pt-3 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold text-slate-700 uppercase tracking-wider">
          <Archive className="h-4 w-4 text-[#6D28D9]" />
          <span>Tamamlanan Yarışmalar ({archiveList.length})</span>
        </div>

        {archiveList.length === 0 ? (
          <p className="text-xs text-slate-500">
            Bu ders için henüz tamamlanmış bir bilgi yarışması yok.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {archiveList.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-3 transition flex items-center justify-between gap-2 ${
                  selectedArchive?.id === item.id
                    ? 'border-[#6D28D9] bg-purple-50'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => loadArchiveDetail(item.id)}
                  className="flex-1 text-left min-w-0"
                >
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Grup: {item.targetGroup === 'ALL' ? 'Tümü' : item.targetGroup} ·{' '}
                    {item.participantCount} katılımcı
                  </div>
                </button>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={busy}
                    title="Yarışmayı Sil"
                    onClick={() => deleteQuiz(item.id)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-100 transition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => loadArchiveDetail(item.id)}
                    className="rounded-lg p-1 text-slate-400 hover:text-slate-700"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedArchive && (
          <div className="rounded-2xl border border-purple-200 bg-purple-50/40 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-900">
                {selectedArchive.title} — Sonuçlar ve Sorular
              </h4>
              <button
                type="button"
                onClick={() => setSelectedArchive(null)}
                className="text-xs font-bold text-slate-600 hover:underline"
              >
                Kapat
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Final Ranking */}
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                <div className="text-xs font-bold text-slate-800">
                  Genel Sıralama ({selectedArchive.leaderboard.length})
                </div>
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {selectedArchive.leaderboard.map((row: any) => (
                    <div
                      key={row.studentId}
                      className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-xs"
                    >
                      <span>
                        <strong>{row.rank}.</strong> {row.displayName} (
                        {row.correctCount} doğru · {row.durationFormatted})
                      </span>
                      <span className="font-bold text-amber-700">
                        {row.points} p
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Questions & Answers */}
              <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                <div className="text-xs font-bold text-slate-800">
                  Sorular ve Doğru Cevaplar ({selectedArchive.questions.length})
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedArchive.questions.map((q: any, idx: number) => (
                    <div
                      key={q.id}
                      className="rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs space-y-1"
                    >
                      <div className="font-bold text-slate-900">
                        {idx + 1}. {q.prompt}
                      </div>
                      <div className="text-emerald-800 font-semibold">
                        Doğru Şık: {q.correctOption} —{' '}
                        {
                          q.options.find((o: any) => o.id === q.correctOption)
                            ?.text
                        }
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
