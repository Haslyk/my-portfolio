'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { apiFetch } from '@/lib/akademi/pc-donanimi/api';
import {
  Archive,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crown,
  Loader2,
  Lock,
  LogOut,
  Medal,
  Sparkles,
  Trophy,
  Users,
  XCircle,
  Zap
} from 'lucide-react';

const OPTION_BASE_STYLE =
  'bg-slate-800 hover:bg-slate-700/90 border-slate-700 text-slate-100';

const CONFETTI_COLORS = [
  '#f59e0b',
  '#10b981',
  '#38bdf8',
  '#f43f5e',
  '#a855f7',
  '#fde047'
];

function ConfettiBurst() {
  const pieces = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: (i % 7) * 0.08,
    duration: 2.2 + (i % 4) * 0.35,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i % 5) * 45)
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{ y: '105vh', opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn'
          }}
          style={{
            left: p.left,
            backgroundColor: p.color
          }}
          className="absolute top-0 h-3 w-2 rounded-sm"
        />
      ))}
    </div>
  );
}

function YarismaContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseCode = searchParams.get('course') || 'ag-temelleri';

  const [viewTab, setViewTab] = useState<'live' | 'archive'>('live');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [optimisticOption, setOptimisticOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // 3-2-1 countdown before question unlocks (compensated for client/server clock skew)
  const [countdownSec, setCountdownSec] = useState<number>(0);
  const clockOffsetMsRef = useRef<number>(0);

  // Final calculating -> full list -> animated podium
  const [calculatingFinal, setCalculatingFinal] = useState(false);
  const [finalStage, setFinalStage] = useState<'none' | 'list' | 'podium'>('none');
  const [finalRevealedForSession, setFinalRevealedForSession] = useState<string | null>(null);

  // Archive state
  const [archiveList, setArchiveList] = useState<any[]>([]);
  const [selectedArchive, setSelectedArchive] = useState<any>(null);

  const fetchQuiz = async (code: string) => {
    try {
      const res = await apiFetch<any>(
        `/api/akademi/live-quiz?course=${encodeURIComponent(code)}`
      );
      if (typeof res?.serverNow === 'number') {
        clockOffsetMsRef.current = res.serverNow - Date.now();
      }
      setData(res);
      setErrorMsg(null);
    } catch (err: any) {
      if (err?.status === 401) {
        router.replace('/akademi');
        return;
      }
      setErrorMsg(err?.message || 'Yarışma verisi alınamadı.');
    } finally {
      setLoading(false);
    }
  };

  const fetchArchive = async (code: string) => {
    try {
      const res = await apiFetch<{ sessions: any[] }>(
        `/api/akademi/live-quiz/archive?course=${encodeURIComponent(code)}`
      );
      setArchiveList(res.sessions || []);
    } catch {
      // ignore
    }
  };

  const openArchiveDetail = async (sessionId: string) => {
    try {
      const res = await apiFetch<{ archive: any }>(
        `/api/akademi/live-quiz/archive?sessionId=${encodeURIComponent(sessionId)}`
      );
      setSelectedArchive(res.archive || null);
    } catch {
      // ignore
    }
  };

  const session = data?.session;
  const hasAnsweredCurrent = Boolean(data?.myAnswer || optimisticOption);

  useEffect(() => {
    setOptimisticOption(null);
  }, [session?.id, session?.currentQuestionIndex]);

  useEffect(() => {
    setLoading(true);
    fetchQuiz(courseCode);
    fetchArchive(courseCode);
  }, [courseCode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Synchronized 3-2-1 countdown driven by server questionStartedAt
  useEffect(() => {
    if (session?.status !== 'QUESTION_ACTIVE' || !session?.questionStartedAt) {
      setCountdownSec(0);
      return;
    }
    const targetMs = new Date(session.questionStartedAt).getTime();
    const updateTick = () => {
      const estimatedServerNow = Date.now() + clockOffsetMsRef.current;
      const diff = targetMs - estimatedServerNow;
      if (diff <= 0) {
        setCountdownSec(0);
      } else {
        setCountdownSec(Math.min(3, Math.ceil(diff / 1000)));
      }
    };
    updateTick();
    const interval = setInterval(updateTick, 150);
    return () => clearInterval(interval);
  }, [session?.status, session?.questionStartedAt, session?.currentQuestionIndex]);

  // Lightweight cached status polling
  useEffect(() => {
    if (session?.status === 'FINISHED') return;

    const intervalMs =
      session?.status === 'QUESTION_ACTIVE' && hasAnsweredCurrent
        ? 4500
        : session?.status === 'QUESTION_RESULTS' ||
          session?.status === 'LOBBY_OPEN' ||
          session?.status === 'LOBBY_CLOSED'
        ? 1500
        : 2000;
    const timer = setInterval(async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const snap = await apiFetch<{
          sessionId: string | null;
          status: string | null;
          currentQuestionIndex: number;
          participantCount: number;
          answeredCount: number;
        }>(`/api/akademi/live-quiz/status?course=${encodeURIComponent(courseCode)}`);

        const stateChanged =
          !data?.session ||
          snap.sessionId !== data.session.id ||
          snap.status !== data.session.status ||
          snap.currentQuestionIndex !== data.session.currentQuestionIndex;

        if (stateChanged) {
          await fetchQuiz(courseCode);
          if (snap.status === 'FINISHED') {
            await fetchArchive(courseCode);
          }
        } else if (
          snap.participantCount !== data.session.participantCount ||
          snap.answeredCount !== data.session.answeredCount
        ) {
          setData((prev: any) =>
            prev?.session
              ? {
                  ...prev,
                  session: {
                    ...prev.session,
                    participantCount: snap.participantCount,
                    answeredCount: snap.answeredCount
                  }
                }
              : prev
          );
        }
      } catch {
        // ignore transient errors
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [
    courseCode,
    session?.status,
    session?.id,
    session?.currentQuestionIndex,
    session?.participantCount,
    session?.answeredCount,
    hasAnsweredCurrent
  ]); // eslint-disable-line react-hooks/exhaustive-deps

  // Final results sequence: Calculating (2.0s) -> Full List (1.2s) -> Animated Top 3 Podium + Confetti
  useEffect(() => {
    if (
      session?.status === 'FINISHED' &&
      finalRevealedForSession !== session.id
    ) {
      setCalculatingFinal(true);
      setFinalStage('none');
      const t1 = setTimeout(() => {
        setCalculatingFinal(false);
        setFinalStage('list');
      }, 2000);
      const t2 = setTimeout(() => {
        setFinalStage('podium');
        setFinalRevealedForSession(session.id);
      }, 3300);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    } else if (session?.status === 'FINISHED' && finalRevealedForSession === session.id) {
      setCalculatingFinal(false);
      setFinalStage('podium');
    }
  }, [session?.status, session?.id, finalRevealedForSession]);

  const handleJoin = async () => {
    if (!session || joining) return;
    setJoining(true);
    setErrorMsg(null);
    try {
      await apiFetch('/api/akademi/live-quiz/join', {
        method: 'POST',
        body: JSON.stringify({ sessionId: session.id })
      });
      await fetchQuiz(courseCode);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Yarışmaya katılınamadı.');
    } finally {
      setJoining(false);
    }
  };

  const handleLeave = async () => {
    if (!session || leaving) return;
    setLeaving(true);
    setErrorMsg(null);
    try {
      await apiFetch('/api/akademi/live-quiz/leave', {
        method: 'POST',
        body: JSON.stringify({ sessionId: session.id })
      });
      await fetchQuiz(courseCode);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Yarışmadan ayrılınamadı.');
    } finally {
      setLeaving(false);
    }
  };

  const handleAnswer = async (opt: 'A' | 'B' | 'C' | 'D') => {
    if (!session || submitting || countdownSec > 0 || optimisticOption || data?.myAnswer) return;
    setOptimisticOption(opt);
    setSubmitting(true);
    try {
      const res = await apiFetch<{
        ok: boolean;
        allAnswered?: boolean;
        answer?: {
          selectedOption: string;
          responseTimeMs: number;
          durationFormatted: string;
        };
      }>('/api/akademi/live-quiz/answer', {
        method: 'POST',
        body: JSON.stringify({
          sessionId: session.id,
          questionIndex: session.currentQuestionIndex,
          selectedOption: opt
        })
      });
      if (res?.answer) {
        setData((prev: any) =>
          prev
            ? {
                ...prev,
                myAnswer: {
                  selectedOption: res.answer!.selectedOption,
                  isCorrect: null,
                  responseTimeMs: res.answer!.responseTimeMs,
                  durationFormatted: res.answer!.durationFormatted,
                  points: null
                }
              }
            : prev
        );
      }
      if (res?.allAnswered) {
        void fetchQuiz(courseCode);
      }
    } catch (err: any) {
      setOptimisticOption(null);
      setErrorMsg(err?.message || 'Yanıt gönderilemedi.');
    } finally {
      setSubmitting(false);
    }
  };

  const currentQ = data?.currentQuestion;
  const myAnswer = data?.myAnswer;
  const isParticipant = Boolean(data?.isParticipant);
  const leaderboard: any[] = data?.leaderboard || [];
  const top3Podium = leaderboard.slice(0, 3);

  const courseLabel =
    courseCode === 'pc-donanimi'
      ? 'Bilgisayar Donanımı'
      : courseCode === 'gorsel-programlama'
      ? 'Görsel Programlama'
      : 'Ağ Temelleri';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {session?.status === 'FINISHED' && finalStage === 'podium' && top3Podium.length > 0 && (
        <ConfettiBurst />
      )}

      <header className="border-b border-slate-800 bg-slate-900 px-4 py-3 sticky top-0 z-30">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href={`/akademi/${courseCode}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Derse Dön
            </Link>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-400" />
              <h1 className="text-base font-bold">{courseLabel} · Bilgi Yarışması</h1>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-slate-800 p-1">
            <button
              type="button"
              onClick={() => setViewTab('live')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewTab === 'live'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Canlı Yarışma
            </button>
            <button
              type="button"
              onClick={() => {
                setViewTab('archive');
                fetchArchive(courseCode);
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                viewTab === 'archive'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Archive className="h-3.5 w-3.5" /> Yarışmalar ({archiveList.length})
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 space-y-6">
        {errorMsg && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-4 py-3 text-xs text-rose-200">
            {errorMsg}
          </div>
        )}

        {viewTab === 'archive' ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Archive className="h-5 w-5 text-amber-400" />
                Tamamlanan Yarışmalar ({courseLabel})
              </h2>
              {archiveList.length === 0 ? (
                <p className="text-sm text-slate-400">
                  Bu derste henüz tamamlanmış bir bilgi yarışması bulunmuyor.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {archiveList.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openArchiveDetail(item.id)}
                      className={`rounded-xl border p-4 text-left transition flex items-center justify-between ${
                        selectedArchive?.id === item.id
                          ? 'border-amber-400 bg-amber-500/10'
                          : 'border-slate-700 bg-slate-800/70 hover:bg-slate-800'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-white">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">
                          {item.participantCount} katılımcı
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {selectedArchive && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-5">
                <h3 className="text-base font-extrabold text-amber-300">
                  {selectedArchive.title} — Genel Sıralama ve Sorular
                </h3>

                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Sıralama
                  </div>
                  {selectedArchive.leaderboard.map((row: any) => (
                    <div
                      key={row.studentId}
                      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-800/60 px-3.5 py-2.5 text-xs"
                    >
                      <span>
                        <strong className="text-amber-300 mr-2">{row.rank}.</strong>
                        {row.displayName} ({row.correctCount} doğru ·{' '}
                        {row.durationFormatted})
                      </span>
                      <span className="font-bold text-emerald-400">
                        {row.points} puan
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Sorular ve Doğru Cevaplar
                  </div>
                  {selectedArchive.questions.map((q: any, idx: number) => (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs space-y-1.5"
                    >
                      <div className="font-bold text-white">
                        {idx + 1}. {q.prompt}
                      </div>
                      <div className="text-emerald-300 font-semibold">
                        Doğru Cevap ({q.correctOption}):{' '}
                        {q.options.find((o: any) => o.id === q.correctOption)?.text}
                      </div>
                      <div className="text-slate-400">{q.explanation}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : loading && !data ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-7 w-7 animate-spin text-sky-400" />
          </div>
        ) : !session ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center space-y-3">
            <Trophy className="h-10 w-10 text-amber-400 mx-auto" />
            <h2 className="text-lg font-bold">Henüz aktif bilgi yarışması yok</h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              Öğretmenin bu ders için yarışmayı başlattığında buradan katılabilirsin.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Session Banner */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  {session.weekOrder === 0
                    ? 'Ders Sonu Genel Özet'
                    : `Hafta ${session.weekOrder}`}
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">
                  {session.title}
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 font-semibold text-slate-200">
                  <Users className="h-3.5 w-3.5 text-sky-400" />
                  {session.participantCount} katılımcı
                </span>
                <span className="rounded-lg bg-slate-800 px-3 py-1.5 font-semibold text-slate-200">
                  Soru {session.currentQuestionIndex + 1} / {session.totalQuestions}
                </span>
              </div>
            </div>

            {/* LOBBY OPEN */}
            {session.status === 'LOBBY_OPEN' && (
              <div className="rounded-2xl border border-sky-500/30 bg-slate-900 p-8 text-center space-y-5">
                <Sparkles className="h-10 w-10 text-sky-400 mx-auto animate-pulse" />
                <div className="space-y-1">
                  <h3 className="text-xl font-bold">Yarışma Lobisi Açık</h3>
                  <p className="text-sm text-slate-400">
                    {session.totalQuestions} soruluk yarışmaya katılmak için aşağıdaki butona bas.
                  </p>
                </div>

                {!isParticipant ? (
                  <button
                    type="button"
                    disabled={joining}
                    onClick={handleJoin}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-extrabold text-slate-950 hover:bg-emerald-400 transition disabled:opacity-50"
                  >
                    {joining ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Zap className="h-4 w-4" />
                    )}
                    Yarışmaya Katıl
                  </button>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Lobidesin! Öğretmenin yarışmayı başlatmasını bekle.
                    </div>
                    <button
                      type="button"
                      disabled={leaving}
                      onClick={handleLeave}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20 transition"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      {leaving ? 'Ayrılınıyor...' : 'Yarışmadan Ayrıl'}
                    </button>
                  </div>
                )}

                {(data.participants || []).length > 0 && (
                  <div className="pt-2 space-y-2">
                    <div className="text-xs font-bold text-slate-400">
                      Katılan Öğrenciler ({data.participants.length})
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {data.participants.map((p: any) => (
                        <span
                          key={p.studentId}
                          className="rounded-full bg-slate-800 border border-slate-700 px-3 py-1 text-xs font-semibold text-slate-200"
                        >
                          {p.displayName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* LOBBY CLOSED */}
            {session.status === 'LOBBY_CLOSED' && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center space-y-4">
                <Lock className="h-9 w-9 text-amber-400 mx-auto" />
                <h3 className="text-lg font-bold">
                  {isParticipant
                    ? 'Girişler Kapandı — Yarışma Başlamak Üzere!'
                    : 'Yarışmaya Girişler Kapatıldı'}
                </h3>
                <p className="text-sm text-slate-400">
                  {isParticipant
                    ? 'Öğretmenin ilk soruyu başlatması bekleniyor...'
                    : 'Öğretmen bu oturuma yeni girişleri kapattı.'}
                </p>
                {isParticipant && (
                  <button
                    type="button"
                    disabled={leaving}
                    onClick={handleLeave}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20 transition"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Yarışmadan Ayrıl
                  </button>
                )}
              </div>
            )}

            {/* ACTIVE QUESTION (with 3-2-1 countdown overlay!) OR QUESTION RESULTS */}
            {(session.status === 'QUESTION_ACTIVE' ||
              session.status === 'QUESTION_RESULTS') &&
              currentQ && (
                <div className="space-y-5">
                  {session.status === 'QUESTION_ACTIVE' && countdownSec > 0 ? (
                    <motion.div
                      key={`countdown-${session.currentQuestionIndex}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-2xl border-2 border-amber-400/50 bg-slate-900 p-12 text-center space-y-4"
                    >
                      <div className="text-sm font-bold uppercase tracking-widest text-amber-300">
                        {session.currentQuestionIndex === 0
                          ? 'İlk Soru Geliyor...'
                          : 'Bir Sonraki Soru Geliyor...'}
                      </div>
                      <motion.div
                        key={countdownSec}
                        initial={{ scale: 1.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.35 }}
                        className="text-7xl font-black text-white"
                      >
                        {countdownSec}
                      </motion.div>
                      <p className="text-xs text-slate-400">
                        Hazır ol — süre sıfırlandığında şıklar açılacak!
                      </p>
                    </motion.div>
                  ) : (
                    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Soru {session.currentQuestionIndex + 1}</span>
                        <span>
                          Yanıtlayan: {session.answeredCount} /{' '}
                          {session.participantCount}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                        {currentQ.prompt}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentQ.options.map((opt: any) => {
                          const selectedCode =
                            myAnswer?.selectedOption || optimisticOption;
                          const isMine = selectedCode === opt.id;
                          const isResults = session.status === 'QUESTION_RESULTS';
                          const isCorrectOpt =
                            isResults && currentQ.correctOption === opt.id;
                          const isWrongMine =
                            isResults && isMine && !isCorrectOpt;
                          const disabled =
                            !isParticipant ||
                            session.status !== 'QUESTION_ACTIVE' ||
                            Boolean(myAnswer) ||
                            Boolean(optimisticOption) ||
                            submitting;

                          let btnStyle = OPTION_BASE_STYLE;
                          if (isCorrectOpt) {
                            btnStyle =
                              'bg-emerald-900/50 border-emerald-400 text-emerald-100';
                          } else if (isWrongMine) {
                            btnStyle =
                              'bg-rose-900/40 border-rose-400 text-rose-100';
                          } else if (isMine) {
                            btnStyle =
                              'bg-sky-900/60 border-sky-400 text-white ring-2 ring-sky-400';
                          }

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={disabled}
                              onClick={() => handleAnswer(opt.id)}
                              className={`rounded-xl border-2 p-4 text-left transition-all duration-75 active:scale-[0.99] flex items-start gap-3 ${btnStyle} ${
                                isResults && !isCorrectOpt && !isMine
                                  ? 'opacity-45'
                                  : ''
                              } disabled:cursor-default`}
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-extrabold text-sm ${
                                  isCorrectOpt
                                    ? 'bg-emerald-500/30 text-emerald-200'
                                    : isMine
                                    ? 'bg-sky-500/30 text-sky-200'
                                    : 'bg-slate-700 text-slate-200'
                                }`}
                              >
                                {opt.id}
                              </span>
                              <span className="text-sm font-bold leading-snug">
                                {opt.text}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {(myAnswer || optimisticOption) && (
                        <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            {session.status === 'QUESTION_RESULTS' ? (
                              myAnswer?.isCorrect ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                              ) : (
                                <XCircle className="h-4 w-4 text-rose-400" />
                              )
                            ) : (
                              <Clock className="h-4 w-4 text-sky-400 animate-pulse" />
                            )}
                            <span>
                              Seçimin:{' '}
                              <strong>
                                {myAnswer?.selectedOption || optimisticOption}
                              </strong>
                              {session.status === 'QUESTION_ACTIVE'
                                ? ' · Tüm öğrenciler yanıtlayana kadar cevaplar gizlidir.'
                                : myAnswer?.isCorrect
                                ? ` · Doğru! (+${myAnswer.points} puan)`
                                : ' · Yanlış'}
                            </span>
                          </div>
                          {myAnswer?.durationFormatted && (
                            <span className="font-mono font-bold text-amber-300">
                              Süre: {myAnswer.durationFormatted}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* QUESTION RESULTS: Top 3 + Animated Sliding Leaderboard */}
                  {session.status === 'QUESTION_RESULTS' && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {currentQ.explanation && (
                        <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/30 p-3.5 text-xs text-emerald-200">
                          <strong>Doğru Cevap ({currentQ.correctOption}):</strong>{' '}
                          {currentQ.explanation}
                        </div>
                      )}

                      {(data.top3Fastest || []).length > 0 && (
                        <div className="rounded-2xl border border-amber-500/30 bg-slate-900 p-4 space-y-2.5">
                          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                            <Trophy className="h-4 w-4" />
                            <span>Bu Sorunun En Hızlı 3 Öğrencisi</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {data.top3Fastest.map((top: any) => (
                              <div
                                key={top.studentId}
                                className="rounded-xl border border-slate-700 bg-slate-800 p-3 flex items-center justify-between"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-slate-950">
                                    {top.rank}
                                  </span>
                                  <span className="text-xs font-bold">
                                    {top.displayName}
                                  </span>
                                </div>
                                <div className="text-right">
                                  <div className="font-mono text-xs font-bold text-emerald-400">
                                    {top.durationFormatted}
                                  </div>
                                  <div className="text-[10px] text-slate-400">
                                    +{top.points} p
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {leaderboard.length > 0 && (
                        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 space-y-2.5">
                          <div className="text-xs font-bold text-slate-300">
                            Soru Sonrası Güncel Sıralama
                          </div>
                          <div className="space-y-2">
                            <AnimatePresence>
                              {leaderboard.map((row) => (
                                <motion.div
                                  key={row.studentId}
                                  layout
                                  transition={{
                                    type: 'spring',
                                    stiffness: 320,
                                    damping: 28
                                  }}
                                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                                    row.rank === 1
                                      ? 'border-amber-400/50 bg-amber-500/10'
                                      : 'border-slate-800 bg-slate-800/70'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-700 font-extrabold text-white">
                                      {row.rank}
                                    </span>
                                    <span className="font-bold text-white">
                                      {row.displayName}
                                    </span>
                                    {row.rankDelta > 0 && (
                                      <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                                        <ArrowUp className="h-3 w-3" /> {row.rankDelta}
                                      </span>
                                    )}
                                    {row.rankDelta < 0 && (
                                      <span className="inline-flex items-center gap-0.5 rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-bold text-rose-300">
                                        <ArrowDown className="h-3 w-3" />{' '}
                                        {Math.abs(row.rankDelta)}
                                      </span>
                                    )}
                                  </div>
                                  <div className="font-extrabold text-amber-300">
                                    {row.points} puan
                                  </div>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              )}

            {/* FINISHED - Calculating -> Full List -> Animated Top 3 Podium + Confetti */}
            {session.status === 'FINISHED' && (
              <>
                {calculatingFinal ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-2xl border border-amber-500/30 bg-slate-900 p-12 text-center space-y-4"
                  >
                    <Loader2 className="h-10 w-10 animate-spin text-amber-400 mx-auto" />
                    <h3 className="text-xl font-extrabold text-white">
                      Sonuçlar Hesaplanıyor...
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Puanlar ve salise farkları birleştiriliyor...
                    </p>
                  </motion.div>
                ) : (
                  <div className="space-y-6">
                    {/* Animated Top 3 Podium (revealed after full list stage) */}
                    {finalStage === 'podium' && top3Podium.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                        className="rounded-3xl border-2 border-amber-400/60 bg-gradient-to-b from-amber-500/15 via-slate-900 to-slate-900 p-6 space-y-5 shadow-xl"
                      >
                        <div className="text-center space-y-1">
                          <div className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
                            Dereceye Giren İlk 3
                          </div>
                          <h3 className="text-2xl font-black text-white">
                            Yarışma Podyumu
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                          {/* 2nd Place */}
                          {top3Podium[1] && (
                            <motion.div
                              initial={{ y: 30, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.15 }}
                              className="order-2 sm:order-1 rounded-2xl border border-slate-500 bg-slate-800/90 p-4 text-center space-y-1.5"
                            >
                              <Medal className="h-7 w-7 text-slate-300 mx-auto" />
                              <div className="text-xs font-extrabold text-slate-300">
                                2. SIRA
                              </div>
                              <div className="text-base font-extrabold text-white">
                                {top3Podium[1].displayName}
                              </div>
                              <div className="text-xs font-bold text-amber-300">
                                {top3Podium[1].points} puan
                              </div>
                              {top3Podium[1].xpEarned && (
                                <div className="inline-block rounded-full bg-teal-500/20 border border-teal-400/30 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-300">
                                  +{top3Podium[1].xpEarned} XP
                                </div>
                              )}
                            </motion.div>
                          )}

                          {/* 1st Place */}
                          {top3Podium[0] && (
                            <motion.div
                              initial={{ y: 30, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.35 }}
                              className="order-1 sm:order-2 rounded-2xl border-2 border-amber-400 bg-amber-500/20 p-5 text-center space-y-2 shadow-lg"
                            >
                              <motion.div
                                animate={{ rotate: [0, -8, 8, 0] }}
                                transition={{ repeat: Infinity, duration: 2.2 }}
                              >
                                <Crown className="h-10 w-10 text-amber-400 mx-auto" />
                              </motion.div>
                              <div className="text-xs font-extrabold text-amber-300">
                                1. KAZANAN
                              </div>
                              <div className="text-xl font-black text-white">
                                {top3Podium[0].displayName}
                              </div>
                              <div className="text-sm font-extrabold text-amber-300">
                                {top3Podium[0].points} puan
                              </div>
                              {top3Podium[0].xpEarned && (
                                <div className="inline-block rounded-full bg-teal-500/25 border border-teal-400/40 px-3 py-0.5 text-xs font-extrabold text-teal-200">
                                  +{top3Podium[0].xpEarned} XP
                                </div>
                              )}
                            </motion.div>
                          )}

                          {/* 3rd Place */}
                          {top3Podium[2] && (
                            <motion.div
                              initial={{ y: 30, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.05 }}
                              className="order-3 rounded-2xl border border-amber-700/60 bg-amber-950/40 p-4 text-center space-y-1.5"
                            >
                              <Medal className="h-6 w-6 text-amber-500 mx-auto" />
                              <div className="text-xs font-extrabold text-amber-400">
                                3. SIRA
                              </div>
                              <div className="text-base font-extrabold text-white">
                                {top3Podium[2].displayName}
                              </div>
                              <div className="text-xs font-bold text-amber-300">
                                {top3Podium[2].points} puan
                              </div>
                              {top3Podium[2].xpEarned && (
                                <div className="inline-block rounded-full bg-teal-500/20 border border-teal-400/30 px-2.5 py-0.5 text-[11px] font-extrabold text-teal-300">
                                  +{top3Podium[2].xpEarned} XP
                                </div>
                              )}
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {/* Full Leaderboard */}
                    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4">
                      <div className="flex items-center gap-2 text-lg font-bold text-amber-300">
                        <Award className="h-6 w-6" />
                        <span>Tüm Sıralama</span>
                      </div>

                      <div className="space-y-2">
                        {leaderboard.map((row, idx) => (
                          <motion.div
                            key={row.studentId}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.06 }}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
                              row.rank === 1
                                ? 'border-amber-400 bg-amber-500/15'
                                : row.rank <= 3
                                ? 'border-amber-500/30 bg-amber-500/5'
                                : 'border-slate-800 bg-slate-800/50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-extrabold text-slate-950">
                                {row.rank}
                              </span>
                              <div>
                                <div className="font-bold text-white">
                                  {row.displayName}
                                </div>
                                <div className="text-xs text-slate-400">
                                  {row.correctCount} doğru · Toplam süre:{' '}
                                  {row.durationFormatted}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-base font-extrabold text-amber-300">
                                {row.points} puan
                              </div>
                              {row.xpEarned && (
                                <div className="text-[11px] font-bold text-teal-300">
                                  +{row.xpEarned} XP
                                </div>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default function LiveQuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
          <Loader2 className="h-7 w-7 animate-spin text-sky-400" />
        </div>
      }
    >
      <YarismaContent />
    </Suspense>
  );
}
