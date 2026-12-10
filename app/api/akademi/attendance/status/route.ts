import { NextRequest, NextResponse } from 'next/server';
import {
  computeAllowedCoursesForStudent,
  getPrismaAsync
} from '@/lib/akademi/services/db';
import { getAuthenticatedStudent } from '@/lib/akademi/services/sessionService';
import { getStudentGroupKey } from '@/lib/akademi/services/progressService';
import { isStudentInTargetGroup } from '@/lib/akademi/services/liveQuizDb';
import {
  getOpenAttendanceSessions,
  hasStudentCheckedIn
} from '@/lib/akademi/services/attendanceDb';

export async function GET(req: NextRequest) {
  try {
    const auth = await getAuthenticatedStudent(req);
    if (!auth.ok) {
      return NextResponse.json({ active: false });
    }

    const url = new URL(req.url);
    const courseCode = url.searchParams.get('course') || 'ag-temelleri';
    const prisma = await getPrismaAsync();

    const allowedCourses = await computeAllowedCoursesForStudent(
      prisma,
      auth.student as any
    );
    if (!allowedCourses.includes(courseCode as any)) {
      return NextResponse.json({ active: false });
    }

    const openSessions = await getOpenAttendanceSessions(prisma, courseCode);
    const groupKey = getStudentGroupKey(
      auth.student.classLevel,
      auth.student.section
    );
    const matched = openSessions.find((s) =>
      isStudentInTargetGroup(groupKey, s.targetGroup)
    );

    if (!matched) {
      return NextResponse.json({ active: false });
    }

    const checkedInAt = await hasStudentCheckedIn(
      prisma,
      matched.id,
      auth.student.id
    );

    return NextResponse.json({
      active: true,
      session: {
        id: matched.id,
        courseCode: matched.courseCode,
        weekOrder: matched.weekOrder,
        targetGroup: matched.targetGroup,
        title: matched.title,
        sessionDate: matched.sessionDate
      },
      alreadyCheckedIn: Boolean(checkedInAt),
      checkedInAt
    });
  } catch (err) {
    console.error('Attendance status error:', err);
    return NextResponse.json({ active: false });
  }
}
