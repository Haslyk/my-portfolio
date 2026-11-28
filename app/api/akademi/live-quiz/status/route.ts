import { NextRequest, NextResponse } from 'next/server';
import { getPrismaAsync } from '@/lib/akademi/services/db';
import { getAuthenticatedStudent } from '@/lib/akademi/services/sessionService';
import { getStudentGroupKey } from '@/lib/akademi/services/progressService';
import {
  getCachedLiveQuizStatus,
  setCachedLiveQuizStatus,
  LiveQuizStatusSnapshot
} from '@/lib/akademi/services/liveQuizCache';
import {
  getParticipantsForSession,
  getSessionTargetGroup,
  isStudentInTargetGroup
} from '@/lib/akademi/services/liveQuizDb';

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const courseCode = url.searchParams.get('course') || 'ag-temelleri';

    const studentAuth = await getAuthenticatedStudent(req);
    const studentGroupKey = studentAuth.ok
      ? getStudentGroupKey(
          studentAuth.student.classLevel,
          studentAuth.student.section
        )
      : null;

    let snapshot = getCachedLiveQuizStatus(courseCode, 2000);

    if (!snapshot) {
      const prisma = await getPrismaAsync();
      const sessions = await (prisma as any).liveQuizSession.findMany({
        where: { courseCode },
        orderBy: { createdAt: 'desc' },
        take: 1
      });

      const latest = sessions[0] || null;
      if (!latest) {
        snapshot = {
          active: false,
          sessionId: null,
          status: null,
          targetGroup: 'ALL',
          currentQuestionIndex: 0,
          participantCount: 0,
          answeredCount: 0
        };
      } else {
        const [participants, answersForQ, targetGroup] = await Promise.all([
          getParticipantsForSession(prisma, latest.id),
          (prisma as any).liveQuizAnswer.findMany({
            where: {
              sessionId: latest.id,
              questionIndex: latest.currentQuestionIndex
            },
            select: { id: true }
          }),
          getSessionTargetGroup(prisma, latest)
        ]);

        snapshot = {
          active: Boolean(latest.status && latest.status !== 'FINISHED'),
          sessionId: latest.id,
          status: latest.status,
          targetGroup,
          currentQuestionIndex: latest.currentQuestionIndex,
          participantCount: participants.length,
          answeredCount: answersForQ.length
        };
      }
      setCachedLiveQuizStatus(courseCode, snapshot);
    }

    const allowedForStudent = studentGroupKey
      ? isStudentInTargetGroup(studentGroupKey, snapshot.targetGroup)
      : true;

    return NextResponse.json({
      ...snapshot,
      active: snapshot.active && allowedForStudent
    });
  } catch {
    return NextResponse.json({
      active: false,
      sessionId: null,
      status: null,
      targetGroup: 'ALL',
      currentQuestionIndex: 0,
      participantCount: 0,
      answeredCount: 0
    });
  }
}
