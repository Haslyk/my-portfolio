"use client";

import React, { useState } from 'react';
import {
  ActivityPublicConfig,
  ValidationFeedbackItem
} from '@/lib/akademi/shared';
import {
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Layers,
  Image as ImageIcon,
  Send,
  Sparkles,
  WifiOff
} from 'lucide-react';

interface WidgetProps {
  config: ActivityPublicConfig;
  state: Record<string, any>;
  onChange: (nextState: Record<string, any>) => void;
  feedbackItems: ValidationFeedbackItem[];
}

export const OrderingWidget: React.FC<WidgetProps> = ({
  config,
  state,
  onChange,
  feedbackItems
}) => {
  // Mode A: Standard card ordering with Up/Down buttons (W3-A1)
  if (config.ordering) {
    const initialCards = config.ordering.initialCards;
    const currentOrderIds: string[] =
      Array.isArray(state.cardOrder) && state.cardOrder.length === initialCards.length
        ? state.cardOrder
        : initialCards.map((c) => c.id);

    const orderedCards = currentOrderIds
      .map((id) => initialCards.find((c) => c.id === id))
      .filter(Boolean) as typeof initialCards;

    const moveCard = (index: number, direction: -1 | 1) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= currentOrderIds.length) return;
      const next = [...currentOrderIds];
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      onChange({ ...state, cardOrder: next });
    };

    return (
      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-sm text-blue-950 font-medium">
          Kartların sağındaki <strong>Yukarı Taşı</strong> ve{' '}
          <strong>Aşağı Taşı</strong> düğmelerini kullanarak adımları 1’den 4’e
          doğru sırala.
        </div>

        <div className="space-y-3">
          {orderedCards.map((card, idx) => {
            const fb = feedbackItems.find((f) => f.fieldId === `pos_${idx + 1}`);
            return (
              <div
                key={card.id}
                className={`bg-white rounded-xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  fb
                    ? fb.isCorrect
                      ? 'border-emerald-500'
                      : 'border-amber-500'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-navy text-white font-extrabold text-base flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-brand-navy text-base">
                      {card.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {card.description}
                    </p>
                    {fb && (
                      <div
                        className={`mt-2 inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg ${
                          fb.isCorrect
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-amber-50 text-amber-900'
                        }`}
                      >
                        {fb.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-amber-600" />
                        )}
                        <span>{fb.message}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Keyboard & click accessible Up/Down buttons */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => moveCard(idx, -1)}
                    disabled={idx === 0}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs sm:text-sm font-bold border border-slate-300"
                    aria-label={`${card.title} kartını yukarı taşı`}
                  >
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                    <span>Yukarı</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCard(idx, 1)}
                    disabled={idx === orderedCards.length - 1}
                    className="flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs sm:text-sm font-bold border border-slate-300"
                    aria-label={`${card.title} kartını aşağı taşı`}
                  >
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    <span>Aşağı</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Mode B: Gamified Packet Recovery Station (W3-A2)
  if (config.missingPacket) {
    return (
      <PacketRecoveryGame
        config={config}
        state={state}
        onChange={onChange}
        feedbackItems={feedbackItems}
      />
    );
  }

  return null;
};

function renderPhotoTile(num: number) {
  switch (num) {
    case 1:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full rounded-lg">
          <rect width="120" height="80" fill="#bae6fd" />
          <circle cx="32" cy="28" r="14" fill="#facc15" />
          <path d="M0 68 Q40 50 120 62 L120 80 L0 80 Z" fill="#7dd3fc" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full rounded-lg">
          <rect width="120" height="80" fill="#bae6fd" />
          <ellipse cx="48" cy="30" rx="22" ry="11" fill="#ffffff" />
          <ellipse cx="64" cy="34" rx="16" ry="9" fill="#f8fafc" />
          <path d="M88 22 Q94 16 100 22" stroke="#334155" strokeWidth="2" fill="none" />
          <path d="M0 62 Q60 48 120 66 L120 80 L0 80 Z" fill="#7dd3fc" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full rounded-lg">
          <rect width="120" height="80" fill="#bae6fd" />
          <polygon points="10,75 55,20 100,75" fill="#64748b" />
          <polygon points="55,20 43,35 67,35" fill="#f8fafc" />
          <line x1="95" y1="75" x2="95" y2="28" stroke="#1e293b" strokeWidth="3" />
          <circle cx="95" cy="25" r="4" fill="#f59e0b" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full rounded-lg">
          <rect width="120" height="80" fill="#e0f2fe" />
          <rect x="0" y="64" width="120" height="16" fill="#86efac" />
          <rect x="18" y="24" width="84" height="44" rx="4" fill="#f59e0b" />
          <rect x="28" y="34" width="16" height="14" fill="#e0f2fe" />
          <rect x="52" y="34" width="16" height="14" fill="#e0f2fe" />
          <rect x="76" y="34" width="16" height="14" fill="#e0f2fe" />
          <rect x="52" y="52" width="16" height="16" fill="#1e293b" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full rounded-lg">
          <rect width="120" height="80" fill="#bbf7d0" />
          <path d="M20 80 L55 30 L80 30 L105 80 Z" fill="#cbd5e1" />
          <rect x="18" y="42" width="8" height="24" fill="#78350f" />
          <circle cx="22" cy="34" r="14" fill="#16a34a" />
          <rect x="94" y="46" width="8" height="22" fill="#78350f" />
          <circle cx="98" cy="38" r="12" fill="#15803d" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 80" className="w-full h-full rounded-lg">
          <rect width="120" height="80" fill="#bbf7d0" />
          <rect x="44" y="36" width="6" height="32" fill="#475569" />
          <rect x="22" y="20" width="52" height="22" rx="4" fill="#1e1b38" />
          <text x="48" y="34" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="bold">
            KAMPÜS
          </text>
          <circle cx="92" cy="56" r="5" fill="#f43f5e" />
          <circle cx="104" cy="60" r="4" fill="#f59e0b" />
        </svg>
      );
  }
}

const PacketRecoveryGame: React.FC<WidgetProps> = ({
  config,
  state,
  onChange,
  feedbackItems
}) => {
  const mp = config.missingPacket!;
  const total = mp.totalPackets || 6;
  const placedSlots: Record<string, number> =
    state.placedSlots && typeof state.placedSlots === 'object'
      ? state.placedSlots
      : {};
  const requestedNumbers: number[] = Array.isArray(state.requestedNumbers)
    ? state.requestedNumbers.map(Number)
    : [];
  const isMerged = Boolean(state.isMerged);
  const moves: number = Number(state.moves || 0);

  const [selectedPacket, setSelectedPacket] = useState<number | null>(null);
  const [flyingPacket, setFlyingPacket] = useState<number | null>(null);
  const [gameTip, setGameTip] = useState<string | null>(null);

  const availablePackets = Array.from(
    new Set([...mp.receivedPackets, ...requestedNumbers])
  ).filter((p) => !Object.values(placedSlots).map(Number).includes(p));

  const correctCount = Array.from({ length: total }, (_, i) => i + 1).filter(
    (slotNum) => Number(placedSlots[String(slotNum)]) === slotNum
  ).length;
  const allCorrect = correctCount === total;

  const handlePlaceInSlot = (slotNum: number) => {
    const existing = placedSlots[String(slotNum)];
    // If clicking an occupied slot without a selected packet -> return it to buffer
    if (existing && selectedPacket === null) {
      const nextSlots = { ...placedSlots };
      delete nextSlots[String(slotNum)];
      onChange({
        ...state,
        placedSlots: nextSlots,
        isMerged: false,
        moves: moves + 1
      });
      setGameTip(`Paket #${existing} tampona geri alındı.`);
      return;
    }

    if (selectedPacket === null) {
      setGameTip('Önce aşağıdaki tampondan bir paket seç, sonra yerleştirmek istediğin kutuya tıkla.');
      return;
    }

    const nextSlots = { ...placedSlots, [String(slotNum)]: selectedPacket };
    onChange({
      ...state,
      placedSlots: nextSlots,
      isMerged: false,
      moves: moves + 1
    });
    if (selectedPacket === slotNum) {
      setGameTip(`Harika! Paket #${selectedPacket} doğru sıraya (${slotNum}. Konum) oturdu.`);
    } else {
      setGameTip(`Dikkat: Paket #${selectedPacket} şu an ${slotNum}. kutuda — sıra numarasını kontrol et!`);
    }
    setSelectedPacket(null);
  };

  const handleRequestMissing = (num: number) => {
    if (mp.receivedPackets.includes(num) || requestedNumbers.includes(num)) {
      setGameTip(`Paket #${num} zaten elinde! Gereksiz ağ trafiği oluşturma.`);
      return;
    }
    setFlyingPacket(num);
    setGameTip(`Göndericiden Paket #${num} isteniyor...`);
    setTimeout(() => {
      setFlyingPacket(null);
      const nextReq = Array.from(new Set([...requestedNumbers, num]));
      onChange({
        ...state,
        requestedNumbers: nextReq,
        isMerged: false,
        moves: moves + 1
      });
      setSelectedPacket(num);
      setGameTip(`Paket #${num} kurtarıldı ve seçildi! Şimdi ızgaradaki ${num}. kutuya tıkla.`);
    }, 420);
  };

  const missingCandidatesToRequest = Array.from(
    { length: total },
    (_, i) => i + 1
  );

  return (
    <div className="space-y-4">
      {/* Top Status & Network Tunnel */}
      <div className="rounded-2xl border-2 border-slate-200 bg-slate-900 text-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Paket Kurtarma İstasyonu · Kampus_Manzarasi.jpg</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-emerald-300">
              {correctCount}/{total} Doğru Sırada
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-amber-300">
              Hamle: {moves}
            </span>
          </div>
        </div>

        {/* Sender -> Line -> Receiver animation */}
        <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-800/70 border border-slate-700 px-3.5 py-2.5 text-xs">
          <span className="font-bold text-sky-300 shrink-0">Gönderici</span>
          <div className="relative flex-1 h-2 rounded-full bg-slate-700 overflow-hidden">
            {flyingPacket !== null && (
              <div className="absolute inset-y-0 left-0 w-1/2 bg-amber-400 rounded-full animate-pulse" />
            )}
          </div>
          <span className="font-bold text-emerald-300 shrink-0">
            {flyingPacket !== null ? `Paket #${flyingPacket} Geliyor...` : 'Alıcı'}
          </span>
        </div>

        {gameTip && (
          <div className="text-xs font-semibold text-amber-200 bg-amber-500/10 border border-amber-400/30 rounded-lg px-3 py-2">
            {gameTip}
          </div>
        )}
      </div>

      {/* 2x3 Visual Photo Puzzle Grid */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-700">
            2×3 Fotoğraf Izgarası (Sıra 1 → 6)
          </h4>
          {selectedPacket !== null && (
            <span className="text-xs font-extrabold text-brand-purple animate-pulse">
              Seçili: Paket #{selectedPacket} → Bir kutuya tıkla
            </span>
          )}
        </div>

        <div
          className={`grid grid-cols-3 ${
            isMerged && allCorrect ? 'gap-0.5 rounded-xl overflow-hidden border-4 border-emerald-500' : 'gap-2.5'
          } transition-all`}
        >
          {Array.from({ length: total }, (_, idx) => {
            const slotNum = idx + 1;
            const placedNum = placedSlots[String(slotNum)]
              ? Number(placedSlots[String(slotNum)])
              : null;
            const isSlotCorrect = placedNum === slotNum;

            return (
              <button
                key={slotNum}
                type="button"
                onClick={() => handlePlaceInSlot(slotNum)}
                className={`relative aspect-[3/2] rounded-xl border-2 overflow-hidden transition-all flex flex-col items-center justify-center p-1 ${
                  isMerged && allCorrect
                    ? 'border-transparent rounded-none p-0'
                    : placedNum === null
                    ? selectedPacket !== null
                      ? 'border-dashed border-brand-purple bg-purple-50 hover:bg-purple-100'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                    : isSlotCorrect
                    ? 'border-emerald-500 bg-emerald-50'
                    : 'border-rose-400 bg-rose-50'
                }`}
              >
                {placedNum !== null ? (
                  <>
                    <div className="w-full h-full">
                      {renderPhotoTile(placedNum)}
                    </div>
                    {!(isMerged && allCorrect) && (
                      <span
                        className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[10px] font-extrabold shadow ${
                          isSlotCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        #{placedNum} {isSlotCorrect ? '✓' : '✕'}
                      </span>
                    )}
                  </>
                ) : (
                  <div className="text-center space-y-1">
                    <WifiOff className="w-4 h-4 text-slate-400 mx-auto" />
                    <div className="text-[11px] font-extrabold text-slate-600">
                      {slotNum}. Konum
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Receiver Buffer (Shuffled Available Packets) */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-2.5">
        <h4 className="text-xs sm:text-sm font-extrabold text-brand-navy">
          Alıcı Tamponu (Yerleştirilmeyi Bekleyen Paketler)
        </h4>
        {availablePackets.length === 0 ? (
          <p className="text-xs font-semibold text-slate-500">
            Tampondaki tüm paketler ızgaraya yerleştirildi.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2.5">
            {availablePackets.map((pkt) => {
              const active = selectedPacket === pkt;
              return (
                <button
                  key={pkt}
                  type="button"
                  onClick={() =>
                    setSelectedPacket((prev) => (prev === pkt ? null : pkt))
                  }
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 font-extrabold text-xs sm:text-sm transition-all ${
                    active
                      ? 'bg-brand-navy text-white border-brand-navy scale-105 shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-900 border-slate-300'
                  }`}
                >
                  <span className="w-7 h-5 inline-block rounded overflow-hidden border border-slate-300">
                    {renderPhotoTile(pkt)}
                  </span>
                  <span>Paket #{pkt}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* TCP Retransmission Console */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-2.5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h4 className="text-xs sm:text-sm font-extrabold text-brand-navy flex items-center gap-1.5">
            <Send className="w-4 h-4 text-brand-purple" />
            <span>TCP Eksik Paket İsteme Konsolu</span>
          </h4>
          <span className="text-[11px] font-semibold text-slate-500">
            Yalnızca kaybolan numaraları iste!
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {missingCandidatesToRequest.map((num) => {
            const alreadyOwned =
              mp.receivedPackets.includes(num) || requestedNumbers.includes(num);
            return (
              <button
                key={num}
                type="button"
                disabled={flyingPacket !== null}
                onClick={() => handleRequestMissing(num)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 text-xs font-extrabold transition ${
                  requestedNumbers.includes(num)
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                    : alreadyOwned
                    ? 'bg-slate-100 border-slate-200 text-slate-500'
                    : 'bg-purple-50 hover:bg-purple-100 border-purple-300 text-purple-900'
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>
                  #{num}{' '}
                  {requestedNumbers.includes(num)
                    ? '(Kurtarıldı)'
                    : mp.receivedPackets.includes(num)
                    ? '(Var)'
                    : 'Yeniden İste'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Merge Action */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={!allCorrect}
          onClick={() => onChange({ ...state, isMerged: true })}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-extrabold text-sm transition-all ${
            isMerged && allCorrect
              ? 'bg-emerald-700 text-white'
              : 'bg-brand-navy hover:bg-brand-navyLight text-white disabled:opacity-40'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>
            {isMerged && allCorrect
              ? 'Fotoğraf Birleştirildi! Şimdi Kontrol Et’e Bas'
              : 'Fotoğrafı Birleştir'}
          </span>
        </button>

        {isMerged && allCorrect && (
          <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
            <ImageIcon className="w-4 h-4 text-emerald-700" />
            <span>Kampus_Manzarasi.jpg (6/6 Paket Kurtarıldı)</span>
          </div>
        )}
      </div>

      {feedbackItems.length > 0 && (
        <div className="space-y-2">
          {feedbackItems.map((fb) => (
            <div
              key={fb.fieldId}
              className={`flex items-start gap-2 p-3 rounded-xl text-sm font-semibold ${
                fb.isCorrect
                  ? 'bg-emerald-50 text-emerald-950 border border-emerald-200'
                  : 'bg-amber-50 text-amber-950 border border-amber-300'
              }`}
            >
              {fb.isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              )}
              <span>{fb.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
