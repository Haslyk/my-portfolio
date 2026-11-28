import crypto from 'crypto';
import { PrismaClient } from '@prisma/client';
import { resolveTargetGroups } from './progressService';

export function isStudentInTargetGroup(
  studentGroupKey: string,
  targetGroup?: string | null
): boolean {
  if (!targetGroup || targetGroup === 'ALL') return true;
  const allowed = resolveTargetGroups(targetGroup);
  return allowed.includes(studentGroupKey);
}

export async function getSessionTargetGroup(
  prisma: PrismaClient,
  session: any
): Promise<string> {
  if (session && typeof session.targetGroup === 'string') {
    return session.targetGroup;
  }
  try {
    const rows: any[] = await prisma.$queryRawUnsafe(
      `SELECT "targetGroup" FROM "LiveQuizSession" WHERE "id" = $1 LIMIT 1`,
      session.id
    );
    return rows?.[0]?.targetGroup || 'ALL';
  } catch {
    return 'ALL';
  }
}

export async function setSessionTargetGroup(
  prisma: PrismaClient,
  sessionId: string,
  targetGroup: string
): Promise<void> {
  try {
    await prisma.$executeRawUnsafe(
      `UPDATE "LiveQuizSession" SET "targetGroup" = $1 WHERE "id" = $2`,
      targetGroup,
      sessionId
    );
  } catch {
    // ignore if column missing
  }
}

export async function getParticipantsForSession(
  prisma: PrismaClient,
  sessionId: string
): Promise<{ id: string; sessionId: string; studentId: string; joinedAt: Date }[]> {
  if ((prisma as any).liveQuizParticipant) {
    return (prisma as any).liveQuizParticipant.findMany({
      where: { sessionId },
      orderBy: { joinedAt: 'asc' }
    });
  }
  return prisma.$queryRawUnsafe(
    `SELECT "id", "sessionId", "studentId", "joinedAt" FROM "LiveQuizParticipant" WHERE "sessionId" = $1 ORDER BY "joinedAt" ASC`,
    sessionId
  );
}

export async function upsertParticipantForSession(
  prisma: PrismaClient,
  sessionId: string,
  studentId: string
): Promise<void> {
  if ((prisma as any).liveQuizParticipant) {
    const existing = await (prisma as any).liveQuizParticipant.findUnique({
      where: { sessionId_studentId: { sessionId, studentId } }
    });
    if (!existing) {
      await (prisma as any).liveQuizParticipant.create({
        data: { sessionId, studentId }
      });
    }
    return;
  }
  const id = crypto.randomUUID();
  await prisma.$executeRawUnsafe(
    `INSERT INTO "LiveQuizParticipant" ("id", "sessionId", "studentId", "joinedAt") VALUES ($1, $2, $3, NOW()) ON CONFLICT ("sessionId", "studentId") DO NOTHING`,
    id,
    sessionId,
    studentId
  );
}

export async function removeParticipantForSession(
  prisma: PrismaClient,
  sessionId: string,
  studentId: string
): Promise<void> {
  if ((prisma as any).liveQuizParticipant) {
    await (prisma as any).liveQuizParticipant.deleteMany({
      where: { sessionId, studentId }
    });
    return;
  }
  await prisma.$executeRawUnsafe(
    `DELETE FROM "LiveQuizParticipant" WHERE "sessionId" = $1 AND "studentId" = $2`,
    sessionId,
    studentId
  );
}

export async function deleteSessionCascade(
  prisma: PrismaClient,
  sessionId: string
): Promise<void> {
  await (prisma as any).liveQuizAnswer.deleteMany({
    where: { sessionId }
  });
  if ((prisma as any).liveQuizParticipant) {
    await (prisma as any).liveQuizParticipant.deleteMany({
      where: { sessionId }
    });
  } else {
    await prisma.$executeRawUnsafe(
      `DELETE FROM "LiveQuizParticipant" WHERE "sessionId" = $1`,
      sessionId
    );
  }
  await (prisma as any).liveQuizSession.delete({
    where: { id: sessionId }
  });
}
