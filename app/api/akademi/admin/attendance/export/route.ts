import { NextRequest, NextResponse } from 'next/server';
import { getPrismaAsync } from '@/lib/akademi/services/db';
import { getAuthenticatedAdmin } from '@/lib/akademi/services/sessionService';
import {
  getAttendanceRecordsWithStudents,
  getAttendanceSessionById
} from '@/lib/akademi/services/attendanceDb';

function csvEscape(val: string | number): string {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET(req: NextRequest) {
  try {
    const auth = await getAuthenticatedAdmin(req);
    if (!auth.ok) return auth.response;

    const url = new URL(req.url);
    const sessionId = url.searchParams.get('sessionId');
    if (!sessionId) {
      return NextResponse.json(
        { error: 'MISSING_SESSION', message: 'sessionId parametresi gerekli.' },
        { status: 400 }
      );
    }

    const prisma = await getPrismaAsync();
    const session = await getAttendanceSessionById(prisma, sessionId);
    if (!session) {
      return NextResponse.json(
        { error: 'NOT_FOUND', message: 'Yoklama oturumu bulunamadı.' },
        { status: 404 }
      );
    }

    const records = await getAttendanceRecordsWithStudents(prisma, sessionId);
    const header = [
      'Sira No',
      'Okul Numarasi',
      'Ad',
      'Soyad',
      'Sinif',
      'Sube',
      'Katilim Zamani'
    ].join(',');

    const lines = records.map((r, idx) => {
      const dt = new Date(r.checkedInAt).toLocaleString('tr-TR', {
        timeZone: 'Europe/Istanbul'
      });
      return [
        idx + 1,
        csvEscape(r.studentNumber),
        csvEscape(r.firstName),
        csvEscape(r.lastName),
        r.classLevel,
        csvEscape(r.section),
        csvEscape(dt)
      ].join(',');
    });

    const csvBody = '\uFEFF' + [header, ...lines].join('\r\n');
    const dateSlug = new Date(session.sessionDate).toISOString().slice(0, 10);
    const filename = `yoklama-${session.courseCode}-hafta-${session.weekOrder}-${dateSlug}.csv`;

    return new NextResponse(csvBody, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`
      }
    });
  } catch (err) {
    console.error('Admin attendance export error:', err);
    return NextResponse.json(
      { error: 'INTERNAL_SERVER_ERROR', message: 'CSV oluşturulamadı.' },
      { status: 500 }
    );
  }
}
