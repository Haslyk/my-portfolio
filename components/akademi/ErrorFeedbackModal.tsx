'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Wrench,
  X
} from 'lucide-react';

export interface ErrorFeedbackItem {
  id: string;
  isCorrect: boolean;
  message: string;
}

interface ErrorFeedbackModalProps {
  open: boolean;
  onClose: () => void;
  failCount: number; // 1, 2, 3+
  summaryMessage: string;
  items?: ErrorFeedbackItem[];
  simpleHint?: string | null;
  detailedHints?: string[];
  solutionCode?: string | null;
}

export const ErrorFeedbackModal: React.FC<ErrorFeedbackModalProps> = ({
  open,
  onClose,
  failCount,
  summaryMessage,
  items = [],
  simpleHint,
  detailedHints = [],
  solutionCode
}) => {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (!open) {
      setShowDetails(false);
      return;
    }
    const timer = setTimeout(() => {
      setShowDetails(true);
    }, 360);
    return () => clearTimeout(timer);
  }, [open, failCount]);

  const tier = failCount >= 3 ? 3 : failCount === 2 ? 2 : 1;
  const failedItems = items.filter((it) => !it.isCorrect);

  const tierConfig =
    tier === 1
      ? {
          emoji: '🤔',
          badge: '1. Deneme · Küçük Bir Pürüz',
          title: 'Az Kaldı! Biraz Daha Düşünelim',
          quip: 'İlk denemede takılmak çok normal — küçük bir ipucuyla kendi başına çözebilirsin.',
          badgeCls: 'bg-amber-100 text-amber-900 border-amber-300',
          accentCls: 'border-amber-300 bg-amber-50/70'
        }
      : tier === 2
      ? {
          emoji: '😅',
          badge: '2. Deneme · Yine Mi Buradayız?',
          title: 'Bilgisayar Bile Kaşını Kaldırdı!',
          quip: 'Neredeyse oluyordu ama ufak bir detay kaçıyor gibi. Bu sefer biraz daha yakından bakalım 👀',
          badgeCls: 'bg-orange-100 text-orange-900 border-orange-300',
          accentCls: 'border-orange-300 bg-orange-50/70'
        }
      : {
          emoji: '🤝',
          badge: '3. Deneme · Tam Çözüm Desteği',
          title: 'Pes Etmek Yok, Birlikte Çözelim!',
          quip: 'Üçüncü denemeye geldik, artık yolu netleştirelim. İşte adım adım çözüm:',
          badgeCls: 'bg-sky-100 text-sky-900 border-sky-300',
          accentCls: 'border-sky-300 bg-sky-50/70'
        };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 340, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border-2 border-slate-200 bg-white shadow-2xl overflow-hidden"
          >
            {/* Header Animation Stage */}
            <div className={`p-5 border-b ${tierConfig.accentCls} relative`}>
              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="absolute top-4 right-4 rounded-xl p-1.5 text-slate-500 hover:bg-white/80 hover:text-slate-900 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 pr-8">
                <motion.div
                  key={`emoji-${tier}-${failCount}`}
                  initial={{ scale: 0.5, rotate: -15 }}
                  animate={
                    tier === 2
                      ? {
                          scale: [1, 1.18, 1],
                          rotate: [0, -12, 12, -6, 0]
                        }
                      : tier === 3
                      ? { scale: [0.8, 1.12, 1], rotate: [0, 6, 0] }
                      : { scale: [0.8, 1.08, 1], rotate: [0, -6, 6, 0] }
                  }
                  transition={{ duration: 0.65 }}
                  className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-3xl shrink-0 select-none"
                >
                  {tierConfig.emoji}
                </motion.div>

                <div className="space-y-1">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${tierConfig.badgeCls}`}
                  >
                    {tierConfig.badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {tierConfig.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium">
                    {tierConfig.quip}
                  </p>
                </div>
              </div>
            </div>

            {/* Body: Tiered Guidance revealed right after initial reaction */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={showDetails ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.28 }}
              className="p-5 space-y-3.5 max-h-[60vh] overflow-y-auto"
            >
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs sm:text-sm font-semibold text-slate-800">
                {summaryMessage}
              </div>

              {/* TIER 1: Simple Hint Only (No heavy details) */}
              {tier === 1 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-950">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    <span>Kısa Yol Gösterici</span>
                  </div>
                  <p className="text-xs text-amber-950/90 leading-relaxed">
                    {simpleHint ||
                      detailedHints[0] ||
                      'Yönergedeki adımları kontrol ederek eksik veya hatalı alanı gözden geçirebilirsin.'}
                  </p>
                  {failedItems.length > 0 && (
                    <p className="text-[11px] font-bold text-amber-800 pt-1">
                      Şu an düzeltmen gereken {failedItems.length} nokta var.
                    </p>
                  )}
                </div>
              )}

              {/* TIER 2: More Detailed Guidance + Specific Failed Items */}
              {tier === 2 && (
                <div className="space-y-2.5">
                  {(detailedHints.length > 0 || simpleHint) && (
                    <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-orange-950">
                        <Wrench className="w-4 h-4 text-orange-600" />
                        <span>Detaylı İpucu</span>
                      </div>
                      <p className="text-xs text-orange-950/90 leading-relaxed">
                        {detailedHints[1] || detailedHints[0] || simpleHint}
                      </p>
                    </div>
                  )}

                  {failedItems.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-xs font-extrabold text-slate-700">
                        Düzeltmen Gereken Noktalar:
                      </div>
                      {failedItems.slice(0, 4).map((fi) => (
                        <div
                          key={fi.id}
                          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/60 px-3 py-2 text-xs text-rose-950 font-medium"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                          <span>{fi.message}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TIER 3: Full Detailed Solution */}
              {tier === 3 && (
                <div className="space-y-3">
                  {failedItems.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-900">
                        <Sparkles className="w-4 h-4 text-sky-600" />
                        <span>Adım Adım Çözüm Açıklaması</span>
                      </div>
                      {failedItems.map((fi) => (
                        <div
                          key={fi.id}
                          className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50/70 px-3 py-2 text-xs text-slate-800 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                          <span>{fi.message}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {detailedHints.length > 0 && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-1">
                      <div className="text-xs font-extrabold text-slate-800">
                        Çözüm Özeti:
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-700">
                        {detailedHints.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {solutionCode && (
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold text-slate-800">
                        Örnek Doğru Çözüm:
                      </div>
                      <pre className="rounded-xl bg-slate-900 p-3 font-mono text-[11px] text-slate-100 overflow-x-auto whitespace-pre-wrap">
                        {solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </motion.div>

            {/* Footer */}
            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-extrabold transition shadow-sm"
              >
                Anladım, Tekrar Dene
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
