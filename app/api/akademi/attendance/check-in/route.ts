import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  computeAllowedCoursesForStudent,
  getPrismaAsync
} from '@/lib/akademi/services/db';
import { getAuthenticatedStudent } from '@/lib/akademi/services/sessionService';
import { getStudentGroupKey } from '@/lib/akademi/services/progressService';
import { isStudentInTargetGroup } from '@/lib/akademi/services/liveQuizDb';
import {
  checkInAttendance,
  getAttendanceSessionById
} from '@/lib/akademi/services/attendanceDb';

const checkInSchema = z.object({
  sessionId: z.string().min(1)
});

export async function POST(req: NextRequest) {
  try {
    const auth = await getAuthenticatedStudent(req);
    if (!auth.ok) return auth.response;

    const body = await req.json().catch(() => ({}));
    const parsed = checkInSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_ERROR', message: 'Geçersiz yoklama isteği.' },
        { status: 400 }
      );
    }

    const prisma = await getPrismaAsync();
    const session = await getAttendanceSessionById(prisma, parsed.data.sessionId);

    if (!session || session.status !== 'OPEN') {
      return NextResponse.json(
        {
          error: 'ATTENDANCE_CLOSED',
          message: 'Bu yoklama oturumu şu anda açık değil veya kapatıldı.'
        },
        { status: 403 }
      );
    }

    const allowedCourses = await computeAllowedCoursesForStudent(
      prisma,
      auth.student as any
    );
    if (!allowedCourses.includes(session.courseCode as any)) {
      return NextResponse.json(
        { error: 'FORBIDDEN', message: 'Bu derse erişim yetkiniz bulunmuyor.' },
        { status: 403 }
      );
    }

    const groupKey = getStudentGroupKey(
      auth.student.classLevel,
      auth.student.section
    );
    if (!isStudentInTargetGroup(groupKey, session.targetGroup)) {
      return NextResponse.json(
        {
          error: 'GROUP_RESTRICTED',
          message: 'Bu yoklama yalnızca seçili sınıf/grup öğrencilerine açıktır.'
        },
        { status: 403 }
      );
    }

    const { checkedInAt } = await checkInAttendance(
      prisma,
      session.id,
      auth.student.id
    );

    return NextResponse.json({
      ok: true,
      checkedInAt,
      student: {
        firstName: auth.student.firstName,
        lastName: auth.student.lastName,
        studentNumber: auth.student.studentNumber,
        classLevel: auth.student.classLevel ?? 2,
        section: auth.student.section || 'A'
      }
    });
  } catch (err) {
    console.error('Attendance check-in error:', err);
    return NextResponse.json(
      { error: 'INTERNAL_SERVER_ERROR', message: 'Yoklama onaylanamadı.' },
      { status: 500 }
    );
  }
}
