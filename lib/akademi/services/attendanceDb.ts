import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

export interface AttendanceSessionRow {
  id: string;
  courseCode: string;
  weekOrder: number;
  targetGroup: string;
  title: string;
  sessionDate: Date;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AttendanceRecordWithStudent {
  id: string;
  sessionId: string;
  studentId: string;
  checkedInAt: Date;
  firstName: string;
  lastName: string;
  studentNumber: string;
  classLevel: number;
  section: string;
}

export async function listAttendanceSessions(
  prisma: PrismaClient,
  courseCode: string
): Promise<AttendanceSessionRow[]> {
  if ((prisma as any).attendanceSession) {
    return (prisma as any).attendanceSession.findMany({
      where: { courseCode },
      orderBy: [{ weekOrder: 'asc' }, { createdAt: 'desc' }]
    });
  }
  return prisma.$queryRawUnsafe<AttendanceSessionRow[]>(
    `SELECT "id", "courseCode", "weekOrder", "targetGroup", "title", "sessionDate", "status", "createdAt", "updatedAt"
     FROM "AttendanceSession"
     WHERE "courseCode" = $1
     ORDER BY "weekOrder" ASC, "createdAt" DESC`,
    courseCode
  );
}

export async function getAttendanceSessionById(
  prisma: PrismaClient,
  sessionId: string
): Promise<AttendanceSessionRow | null> {
  if ((prisma as any).attendanceSession) {
    return (prisma as any).attendanceSession.findUnique({
      where: { id: sessionId }
    });
  }
  const rows = await prisma.$queryRawUnsafe<AttendanceSessionRow[]>(
    `SELECT "id", "courseCode", "weekOrder", "targetGroup", "title", "sessionDate", "status", "createdAt", "updatedAt"
     FROM "AttendanceSession"
     WHERE "id" = $1
     LIMIT 1`,
    sessionId
  );
  return rows[0] || null;
}

export async function getOpenAttendanceSessions(
  prisma: PrismaClient,
  courseCode: string
): Promise<AttendanceSessionRow[]> {
  if ((prisma as any).attendanceSession) {
    return (prisma as any).attendanceSession.findMany({
      where: { courseCode, status: 'OPEN' },
      orderBy: { createdAt: 'desc' }
    });
  }
  return prisma.$queryRawUnsafe<AttendanceSessionRow[]>(
    `SELECT "id", "courseCode", "weekOrder", "targetGroup", "title", "sessionDate", "status", "createdAt", "updatedAt"
     FROM "AttendanceSession"
     WHERE "courseCode" = $1 AND "status" = 'OPEN'
     ORDER BY "createdAt" DESC`,
    courseCode
  );
}

export async function createAttendanceSession(
  prisma: PrismaClient,
  data: {
    courseCode: string;
    weekOrder: number;
    targetGroup: string;
    title: string;
  }
): Promise<AttendanceSessionRow> {
  if ((prisma as any).attendanceSession) {
    return (prisma as any).attendanceSession.create({
      data: {
        courseCode: data.courseCode,
        weekOrder: data.weekOrder,
        targetGroup: data.targetGroup,
        title: data.title,
        status: 'OPEN'
      }
    });
  }
  const id = crypto.randomUUID();
  await prisma.$executeRawUnsafe(
    `INSERT INTO "AttendanceSession" ("id", "courseCode", "weekOrder", "targetGroup", "title", "sessionDate", "status", "createdAt", "updatedAt")
     VALUES ($1, $2, $3, $4, $5, NOW(), 'OPEN', NOW(), NOW())`,
    id,
    data.courseCode,
    data.weekOrder,
    data.targetGroup,
    data.title
  );
  const created = await getAttendanceSessionById(prisma, id);
  return created!;
}

export async function setAttendanceSessionStatus(
  prisma: PrismaClient,
  sessionId: string,
  status: 'OPEN' | 'CLOSED'
): Promise<void> {
  if ((prisma as any).attendanceSession) {
    await (prisma as any).attendanceSession.update({
      where: { id: sessionId },
      data: { status }
    });
    return;
  }
  await prisma.$executeRawUnsafe(
    `UPDATE "AttendanceSession" SET "status" = $2, "updatedAt" = NOW() WHERE "id" = $1`,
    sessionId,
    status
  );
}

export async function deleteAttendanceSession(
  prisma: PrismaClient,
  sessionId: string
): Promise<void> {
  if ((prisma as any).attendanceSession) {
    await (prisma as any).attendanceSession.delete({
      where: { id: sessionId }
    });
    return;
  }
  await prisma.$executeRawUnsafe(
    `DELETE FROM "AttendanceRecord" WHERE "sessionId" = $1`,
    sessionId
  );
  await prisma.$executeRawUnsafe(
    `DELETE FROM "AttendanceSession" WHERE "id" = $1`,
    sessionId
  );
}

export async function removeAttendanceRecord(
  prisma: PrismaClient,
  recordId: string
): Promise<void> {
  if ((prisma as any).attendanceRecord) {
    await (prisma as any).attendanceRecord.deleteMany({
      where: { id: recordId }
    });
    return;
  }
  await prisma.$executeRawUnsafe(
    `DELETE FROM "AttendanceRecord" WHERE "id" = $1`,
    recordId
  );
}

export async function checkInAttendance(
  prisma: PrismaClient,
  sessionId: string,
  studentId: string
): Promise<{ checkedInAt: Date }> {
  if ((prisma as any).attendanceRecord) {
    const rec = await (prisma as any).attendanceRecord.upsert({
      where: {
        sessionId_studentId: { sessionId, studentId }
      },
      update: {},
      create: { sessionId, studentId }
    });
    return { checkedInAt: rec.checkedInAt };
  }
  const id = crypto.randomUUID();
  await prisma.$executeRawUnsafe(
    `INSERT INTO "AttendanceRecord" ("id", "sessionId", "studentId", "checkedInAt")
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT ("sessionId", "studentId") DO NOTHING`,
    id,
    sessionId,
    studentId
  );
  const rows = await prisma.$queryRawUnsafe<{ checkedInAt: Date }[]>(
    `SELECT "checkedInAt" FROM "AttendanceRecord" WHERE "sessionId" = $1 AND "studentId" = $2 LIMIT 1`,
    sessionId,
    studentId
  );
  return { checkedInAt: rows[0]?.checkedInAt || new Date() };
}

export async function hasStudentCheckedIn(
  prisma: PrismaClient,
  sessionId: string,
  studentId: string
): Promise<Date | null> {
  if ((prisma as any).attendanceRecord) {
    const rec = await (prisma as any).attendanceRecord.findUnique({
      where: { sessionId_studentId: { sessionId, studentId } }
    });
    return rec ? rec.checkedInAt : null;
  }
  const rows = await prisma.$queryRawUnsafe<{ checkedInAt: Date }[]>(
    `SELECT "checkedInAt" FROM "AttendanceRecord" WHERE "sessionId" = $1 AND "studentId" = $2 LIMIT 1`,
    sessionId,
    studentId
  );
  return rows[0]?.checkedInAt || null;
}

export async function getAttendanceRecordsWithStudents(
  prisma: PrismaClient,
  sessionId: string
): Promise<AttendanceRecordWithStudent[]> {
  if ((prisma as any).attendanceRecord) {
    const rows = await (prisma as any).attendanceRecord.findMany({
      where: { sessionId },
      include: {
        student: {
          select: {
            firstName: true,
            lastName: true,
            studentNumber: true,
            classLevel: true,
            section: true
          }
        }
      },
      orderBy: { checkedInAt: 'asc' }
    });
    return rows.map((r: any) => ({
      id: r.id,
      sessionId: r.sessionId,
      studentId: r.studentId,
      checkedInAt: r.checkedInAt,
      firstName: r.student.firstName,
      lastName: r.student.lastName,
      studentNumber: r.student.studentNumber,
      classLevel: r.student.classLevel ?? 2,
      section: r.student.section || 'A'
    }));
  }
  return prisma.$queryRawUnsafe<AttendanceRecordWithStudent[]>(
    `SELECT ar."id", ar."sessionId", ar."studentId", ar."checkedInAt",
            s."firstName", s."lastName", s."studentNumber", s."classLevel", s."section"
     FROM "AttendanceRecord" ar
     JOIN "Student" s ON s."id" = ar."studentId"
     WHERE ar."sessionId" = $1
     ORDER BY ar."checkedInAt" ASC`,
    sessionId
  );
}

export async function getAttendanceRecordCounts(
  prisma: PrismaClient,
  sessionIds: string[]
): Promise<Map<string, number>> {
  const map = new Map<string, number>();
  if (sessionIds.length === 0) return map;
  if ((prisma as any).attendanceRecord) {
    const grouped = await (prisma as any).attendanceRecord.groupBy({
      by: ['sessionId'],
      where: { sessionId: { in: sessionIds } },
      _count: { _all: true }
    });
    for (const g of grouped) {
      map.set(g.sessionId, g._count._all);
    }
    return map;
  }
  const rows = await prisma.$queryRawUnsafe<{ sessionId: string; cnt: bigint }[]>(
    `SELECT "sessionId", COUNT(*)::bigint AS "cnt"
     FROM "AttendanceRecord"
     WHERE "sessionId" = ANY($1)
     GROUP BY "sessionId"`,
    sessionIds
  );
  for (const r of rows) {
    map.set(r.sessionId, Number(r.cnt));
  }
  return map;
}
