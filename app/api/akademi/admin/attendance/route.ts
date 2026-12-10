import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  computeAllowedCoursesForStudent,
  getPrismaAsync
} from '@/lib/akademi/services/db';
import { getAuthenticatedAdmin } from '@/lib/akademi/services/sessionService';
import { getStudentGroupKey } from '@/lib/akademi/services/progressService';
import { isStudentInTargetGroup } from '@/lib/akademi/services/liveQuizDb';
import {
  createAttendanceSession,
  deleteAttendanceSession,
  getAttendanceRecordCounts,
  getAttendanceRecordsWithStudents,
  getAttendanceSessionById,
  listAttendanceSessions,
  removeAttendanceRecord,
  setAttendanceSessionStatus
} from '@/lib/akademi/services/attendanceDb';

const postSchema = z.object({
  courseCode: z.enum(['ag-temelleri', 'pc-donanimi', 'gorsel-programlama']),
  action: z.enum(['OPEN', 'CLOSE', 'REOPEN', 'DELETE', 'REMOVE_RECORD']),
  weekOrder: z.number().int().min(1).max(16).optional(),
  targetGroup: z.string().optional(),
  sessionId: z.string().optional(),
  recordId: z.string().optional()
});

export async function GET(req: NextRequest) {
  try {
    const auth = await getAuthenticatedAdmin(req);
    if (!auth.ok) return auth.response;

    const url = new URL(req.url);
    const courseCode = url.searchParams.get('course') || 'ag-temelleri';
    const sessionId = url.searchParams.get('sessionId');
    const prisma = await getPrismaAsync();

    const sessions = await listAttendanceSessions(prisma, courseCode);
    const countsMap = await getAttendanceRecordCounts(
      prisma,
      sessions.map((s) => s.id)
    );

    const activeSessionId =
      sessionId ||
      sessions.find((s) => s.status === 'OPEN')?.id ||
      sessions[0]?.id ||
      null;

    const selectedSession =
      sessions.find((s) => s.id === activeSessionId) || null;
    const selectedRecords = activeSessionId
      ? await getAttendanceRecordsWithStudents(prisma, activeSessionId)
      : [];

    // Compute absent students ("kimler kaldı") for the selected session
    let absentStudents: any[] = [];
    if (selectedSession) {
      const checkedInIds = new Set(selectedRecords.map((r) => r.studentId));
      const allApproved = await prisma.student.findMany({
        where: { approvalStatus: 'APPROVED' },
        orderBy: [{ classLevel: 'asc' }, { section: 'asc' }, { firstName: 'asc' }]
      });
      for (const st of allApproved) {
        if (checkedInIds.has(st.id)) continue;
        const gKey = getStudentGroupKey(st.classLevel, st.section);
        if (!isStudentInTargetGroup(gKey, selectedSession.targetGroup)) continue;
        const allowed = await computeAllowedCoursesForStudent(prisma, st as any);
        if (!allowed.includes(courseCode as any)) continue;
        absentStudents.push({
          orderNumber: absentStudents.length + 1,
          studentId: st.id,
          fullName: `${st.firstName} ${st.lastName}`,
          studentNumber: st.studentNumber,
          groupKey: gKey
        });
      }
    }

    return NextResponse.json({
      sessions: sessions.map((s) => ({
        ...s,
        attendeeCount: countsMap.get(s.id) || 0
      })),
      selectedSessionId: activeSessionId,
      attendees: selectedRecords.map((r, idx) => ({
        orderNumber: idx + 1,
        id: r.id,
        studentId: r.studentId,
        firstName: r.firstName,
        lastName: r.lastName,
        fullName: `${r.firstName} ${r.lastName}`,
        studentNumber: r.studentNumber,
        classLevel: r.classLevel,
        section: r.section,
        groupKey: `${r.classLevel}-${r.section}`,
        checkedInAt: r.checkedInAt
      })),
      absentStudents
    });
  } catch (err) {
    console.error('Admin attendance GET error:', err);
    return NextResponse.json(
      { error: 'INTERNAL_SERVER_ERROR', message: 'Yoklama listesi yüklenemedi.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await getAuthenticatedAdmin(req);
    if (!auth.ok) return auth.response;

    const body = await req.json().catch(() => ({}));
    const parsed = postSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_ERROR', message: 'Geçersiz yoklama komutu.' },
        { status: 400 }
      );
    }

    const prisma = await getPrismaAsync();
    const {
      courseCode,
      action,
      weekOrder = 1,
      targetGroup = 'ALL',
      sessionId,
      recordId
    } = parsed.data;

    if (action === 'REMOVE_RECORD') {
      if (!recordId) {
        return NextResponse.json(
          { error: 'MISSING_RECORD', message: 'Kayıt ID gerekli.' },
          { status: 400 }
        );
      }
      await removeAttendanceRecord(prisma, recordId);
      return NextResponse.json({ ok: true });
    }

    if (action === 'OPEN') {
      const created = await createAttendanceSession(prisma, {
        courseCode,
        weekOrder,
        targetGroup,
        title: `${weekOrder}. Hafta Yoklaması`
      });
      return NextResponse.json({ ok: true, session: created });
    }

    if (!sessionId) {
      return NextResponse.json(
        { error: 'MISSING_SESSION', message: 'Oturum ID gerekli.' },
        { status: 400 }
      );
    }

    const existing = await getAttendanceSessionById(prisma, sessionId);
    if (!existing) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: 'Yoklama oturumu bulunamadı.' },
        { status: 404 }
      );
    }

    if (action === 'CLOSE') {
      await setAttendanceSessionStatus(prisma, sessionId, 'CLOSED');
      return NextResponse.json({ ok: true });
    }

    if (action === 'REOPEN') {
      await setAttendanceSessionStatus(prisma, sessionId, 'OPEN');
      return NextResponse.json({ ok: true });
    }

    if (action === 'DELETE') {
      await deleteAttendanceSession(prisma, sessionId);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Admin attendance POST error:', err);
    return NextResponse.json(
      { error: 'INTERNAL_SERVER_ERROR', message: 'Yoklama işlemi başarısız.' },
      { status: 500 }
    );
  }
}
