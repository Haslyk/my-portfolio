import { PrismaClient } from '@prisma/client';
import { getParticipantsForSession } from './liveQuizDb';

export interface StudentXpSummary {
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

const LEVEL_TITLES = [
  'Çırak',
  'Kaşif',
  'Teknisyen',
  'Uzman',
  'Usta',
  'Kıdemli Uzman',
  'Baş Mimar',
  'Atölye Efsanesi'
];

export function getXpForActivity(category: string, checkCount: number): number {
  const base =
    category === 'QUIZ' ? 75 : category === 'HOMEWORK' ? 60 : 50;
  const firstTryBonus = (checkCount || 1) <= 1 ? 15 : 0;
  return base + firstTryBonus;
}

export function getXpForQuizRank(rank: number): number {
  if (rank === 1) return 200;
  if (rank === 2) return 150;
  if (rank === 3) return 100;
  if (rank === 4 || rank === 5) return 60;
  return 30;
}

export function computeLevelFromXp(totalXp: number): {
  level: number;
  title: string;
  currentLevelMinXp: number;
  nextLevelMinXp: number;
  xpIntoLevel: number;
  xpNeededForNext: number;
  progressPercent: number;
} {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  let currentLevelMinXp = 0;
  let stepXp = 100;

  while (safeXp >= currentLevelMinXp + stepXp) {
    currentLevelMinXp += stepXp;
    level += 1;
    stepXp = 100 + (level - 1) * 50; // Lv1->2: 100, Lv2->3: 150, Lv3->4: 200, ...
  }

  const nextLevelMinXp = currentLevelMinXp + stepXp;
  const xpIntoLevel = safeXp - currentLevelMinXp;
  const xpNeededForNext = stepXp;
  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((xpIntoLevel / xpNeededForNext) * 100))
  );
  const title =
    LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)];

  return {
    level,
    title,
    currentLevelMinXp,
    nextLevelMinXp,
    xpIntoLevel,
    xpNeededForNext,
    progressPercent
  };
}

function rankSessionParticipants(
  participantIds: string[],
  answers: {
    studentId: string;
    points: number;
    isCorrect: boolean;
    responseTimeMs: number;
  }[]
): { studentId: string; rank: number }[] {
  const totals = new Map<
    string,
    { points: number; correctCount: number; totalMs: number }
  >();

  for (const pid of participantIds) {
    totals.set(pid, { points: 0, correctCount: 0, totalMs: 0 });
  }

  for (const a of answers) {
    const prev = totals.get(a.studentId) || {
      points: 0,
      correctCount: 0,
      totalMs: 0
    };
    totals.set(a.studentId, {
      points: prev.points + (a.points || 0),
      correctCount: prev.correctCount + (a.isCorrect ? 1 : 0),
      totalMs: prev.totalMs + (a.isCorrect ? a.responseTimeMs : 0)
    });
  }

  return Array.from(totals.entries())
    .sort((a, b) => {
      if (b[1].points !== a[1].points) return b[1].points - a[1].points;
      if (b[1].correctCount !== a[1].correctCount)
        return b[1].correctCount - a[1].correctCount;
      return a[1].totalMs - b[1].totalMs;
    })
    .map(([studentId], idx) => ({ studentId, rank: idx + 1 }));
}

export async function computeStudentXpSummary(
  prisma: PrismaClient,
  studentId: string
): Promise<StudentXpSummary> {
  const map = await computeBulkStudentXpMap(prisma, [studentId]);
  return (
    map.get(studentId) || {
      totalXp: 0,
      activityXp: 0,
      quizXp: 0,
      completedActivitiesCount: 0,
      quizParticipationsCount: 0,
      quizPodiumCount: 0,
      ...computeLevelFromXp(0)
    }
  );
}

export async function computeBulkStudentXpMap(
  prisma: PrismaClient,
  studentIds: string[]
): Promise<Map<string, StudentXpSummary>> {
  const result = new Map<string, StudentXpSummary>();
  if (studentIds.length === 0) return result;

  const targetSet = new Set(studentIds);
  const acc = new Map<
    string,
    {
      activityXp: number;
      quizXp: number;
      completedActivitiesCount: number;
      quizParticipationsCount: number;
      quizPodiumCount: number;
    }
  >();

  for (const sid of studentIds) {
    acc.set(sid, {
      activityXp: 0,
      quizXp: 0,
      completedActivitiesCount: 0,
      quizParticipationsCount: 0,
      quizPodiumCount: 0
    });
  }

  // 1) All completed NORMAL attempts (retroactive + current)
  const completedAttempts = await prisma.activityAttempt.findMany({
    where: {
      studentId: { in: studentIds },
      mode: 'NORMAL',
      status: 'COMPLETED'
    },
    select: {
      studentId: true,
      activityId: true,
      checkCount: true,
      activity: {
        select: { type: true }
      }
    }
  });

  // Deduplicate per (studentId, activityId), keeping best checkCount
  const bestPerActivity = new Map<
    string,
    { studentId: string; category: string; checkCount: number }
  >();
  for (const att of completedAttempts) {
    const key = `${att.studentId}::${att.activityId}`;
    const existing = bestPerActivity.get(key);
    const cc = att.checkCount || 1;
    if (!existing || cc < existing.checkCount) {
      bestPerActivity.set(key, {
        studentId: att.studentId,
        category: att.activity?.type || 'REQUIRED_ACTIVITY',
        checkCount: cc
      });
    }
  }

  for (const entry of bestPerActivity.values()) {
    const bucket = acc.get(entry.studentId);
    if (!bucket) continue;
    bucket.completedActivitiesCount += 1;
    bucket.activityXp += getXpForActivity(entry.category, entry.checkCount);
  }

  // 2) All FINISHED live quiz sessions (retroactive + current)
  const finishedQuizzes = await (prisma as any).liveQuizSession.findMany({
    where: { status: 'FINISHED' },
    select: { id: true }
  });

  for (const session of finishedQuizzes) {
    const [participants, answers]: [any[], any[]] = await Promise.all([
      getParticipantsForSession(prisma, session.id),
      (prisma as any).liveQuizAnswer.findMany({
        where: { sessionId: session.id },
        select: {
          studentId: true,
          points: true,
          isCorrect: true,
          responseTimeMs: true
        }
      })
    ]);

    const participantIds = Array.from(
      new Set([
        ...participants.map((p) => p.studentId),
        ...answers.map((a) => a.studentId)
      ])
    );

    const ranked = rankSessionParticipants(participantIds, answers);
    for (const row of ranked) {
      if (!targetSet.has(row.studentId)) continue;
      const bucket = acc.get(row.studentId);
      if (!bucket) continue;
      bucket.quizParticipationsCount += 1;
      if (row.rank <= 3) bucket.quizPodiumCount += 1;
      bucket.quizXp += getXpForQuizRank(row.rank);
    }
  }

  for (const [sid, bucket] of acc.entries()) {
    const totalXp = bucket.activityXp + bucket.quizXp;
    result.set(sid, {
      totalXp,
      activityXp: bucket.activityXp,
      quizXp: bucket.quizXp,
      completedActivitiesCount: bucket.completedActivitiesCount,
      quizParticipationsCount: bucket.quizParticipationsCount,
      quizPodiumCount: bucket.quizPodiumCount,
      ...computeLevelFromXp(totalXp)
    });
  }

  return result;
}
