import { NextRequest, NextResponse } from 'next/server';
import {
  computeAllowedCoursesForStudent,
  getPrismaAsync
} from '@/lib/akademi/services/db';
import {
  getAuthenticatedAdmin,
  getAuthenticatedStudent
} from '@/lib/akademi/services/sessionService';
import { getLiveQuizQuestions } from '@/lib/akademi/liveQuizBank';
import { formatDurationMsTr } from '@/app/api/akademi/leaderboard/route';
import {
  getParticipantsForSession,
  getSessionTargetGroup,
  isStudentInTargetGroup
} from '@/lib/akademi/services/liveQuizDb';
import { getStudentGroupKey } from '@/lib/akademi/services/progressService';
import { getXpForQuizRank } from '@/lib/akademi/services/xpService';

export async function GET(req: NextRequest) {
  try {
    const studentAuth = await getAuthenticatedStudent(req);
    const adminAuth = studentAuth.ok ? null : await getAuthenticatedAdmin(req);
    if (!studentAuth.ok && (!adminAuth || !adminAuth.ok)) {
      return studentAuth.response;
    }

    const url = new URL(req.url);
    const courseCode = url.searchParams.get('course');
    const sessionId = url.searchParams.get('sessionId');
    const prisma = await getPrismaAsync();

    let allowedCourses: string[] | null = null;
    let studentGroupKey: string | null = null;
    if (studentAuth.ok) {
      allowedCourses = await computeAllowedCoursesForStudent(
        prisma,
        studentAuth.student as any
      );
      if (courseCode && !allowedCourses.includes(courseCode)) {
        return NextResponse.json(
          {
            error: 'FORBIDDEN',
            message: 'Bu dersin yarışma arşivine erişim yetkiniz bulunmuyor.'
          },
          { status: 403 }
        );
      }
      studentGroupKey = getStudentGroupKey(
        studentAuth.student.classLevel,
        studentAuth.student.section
      );
    }

    if (sessionId) {
      const session = await (prisma as any).liveQuizSession.findUnique({
        where: { id: sessionId }
      });
      if (!session || session.status !== 'FINISHED') {
        return NextResponse.json({ archive: null });
      }

      const [participants, answers, targetGroup] = await Promise.all([
        getParticipantsForSession(prisma, session.id),
        (prisma as any).liveQuizAnswer.findMany({
          where: { sessionId: session.id }
        }),
        getSessionTargetGroup(prisma, session)
      ]);

      if (studentAuth.ok) {
        const participated = participants.some(
          (p) => p.studentId === studentAuth.student.id
        );
        if (
          !allowedCourses?.includes(session.courseCode) ||
          (!participated && !isStudentInTargetGroup(studentGroupKey || '', targetGroup))
        ) {
          return NextResponse.json(
            {
              error: 'FORBIDDEN',
              message: 'Bu yarışma arşivini görüntüleme yetkiniz yok.'
            },
            { status: 403 }
          );
        }
      }

      const studentIds = Array.from(
        new Set([
          ...participants.map((p) => p.studentId),
          ...answers.map((a: any) => a.studentId)
        ])
      );
      const students =
        studentIds.length > 0
          ? await prisma.student.findMany({
              where: { id: { in: studentIds } },
              select: { id: true, firstName: true, lastName: true }
            })
          : [];
      const studentMap = new Map(students.map((s) => [s.id, s]));

      const totals = new Map<
        string,
        { points: number; correctCount: number; totalMs: number }
      >();
      for (const sid of studentIds) {
        totals.set(sid, { points: 0, correctCount: 0, totalMs: 0 });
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

      const leaderboard = Array.from(totals.entries())
        .map(([sid, agg]) => {
          const st = studentMap.get(sid);
          return {
            studentId: sid,
            displayName: st
              ? `${st.firstName} ${st.lastName.charAt(0)}.`
              : 'Öğrenci',
            points: agg.points,
            correctCount: agg.correctCount,
            totalMs: agg.totalMs,
            durationFormatted: formatDurationMsTr(agg.totalMs || 1)
          };
        })
        .sort((a, b) => {
          if (b.points !== a.points) return b.points - a.points;
          if (b.correctCount !== a.correctCount)
            return b.correctCount - a.correctCount;
          return a.totalMs - b.totalMs;
        })
        .map((r, idx) => ({
          rank: idx + 1,
          xpEarned: getXpForQuizRank(idx + 1),
          ...r
        }));

      const questions = getLiveQuizQuestions(session.courseCode, session.weekOrder);

      return NextResponse.json({
        archive: {
          id: session.id,
          courseCode: session.courseCode,
          weekOrder: session.weekOrder,
          targetGroup,
          title: session.title,
          finishedAt: session.updatedAt,
          questions,
          leaderboard
        }
      });
    }

    const finishedSessions = await (prisma as any).liveQuizSession.findMany({
      where: {
        status: 'FINISHED',
        ...(courseCode ? { courseCode } : {})
      },
      orderBy: { updatedAt: 'desc' },
      take: 20
    });

    const rawItems = await Promise.all(
      finishedSessions.map(async (s: any) => {
        const targetGroup = await getSessionTargetGroup(prisma, s);
        const participants = await getParticipantsForSession(prisma, s.id);
        if (studentAuth.ok) {
          const participated = participants.some(
            (p) => p.studentId === studentAuth.student.id
          );
          if (
            !allowedCourses?.includes(s.courseCode) ||
            (!participated && !isStudentInTargetGroup(studentGroupKey || '', targetGroup))
          ) {
            return null;
          }
        }
        return {
          id: s.id,
          courseCode: s.courseCode,
          weekOrder: s.weekOrder,
          targetGroup,
          title: s.title,
          participantCount: participants.length,
          finishedAt: s.updatedAt
        };
      })
    );

    return NextResponse.json({ sessions: rawItems.filter(Boolean) });
  } catch (err) {
    console.error('Live quiz archive error:', err);
    return NextResponse.json(
      { error: 'INTERNAL_SERVER_ERROR', message: 'Yarışma arşivi yüklenemedi.' },
      { status: 500 }
    );
  }
}
