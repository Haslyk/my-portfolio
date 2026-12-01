import { NextRequest, NextResponse } from 'next/server';
import {
  computeAllowedCoursesForStudent,
  getPrismaAsync
} from '@/lib/akademi/services/db';
import { getAuthenticatedStudent } from '@/lib/akademi/services/sessionService';
import {
  computeLevelFromXp,
  computeStudentXpSummary
} from '@/lib/akademi/services/xpService';

export async function GET(req: NextRequest) {
  try {
    const auth = await getAuthenticatedStudent(req, { allowPending: true });
    if (!auth.ok) return auth.response;

    const prisma = await getPrismaAsync();
    const freshStudent = await prisma.student.update({
      where: { id: auth.student.id },
      data: { lastSeenAt: new Date() }
    });

    const isApproved = (freshStudent as any).approvalStatus === 'APPROVED';
    const [visibleCourses, xp] = await Promise.all([
      isApproved
        ? computeAllowedCoursesForStudent(prisma, freshStudent as any)
        : Promise.resolve([]),
      isApproved
        ? computeStudentXpSummary(prisma, freshStudent.id)
        : Promise.resolve({
            totalXp: 0,
            activityXp: 0,
            quizXp: 0,
            completedActivitiesCount: 0,
            quizParticipationsCount: 0,
            quizPodiumCount: 0,
            ...computeLevelFromXp(0)
          })
    ]);

    return NextResponse.json({
      student: {
        id: freshStudent.id,
        firstName: freshStudent.firstName,
        lastName: freshStudent.lastName,
        studentNumber: freshStudent.studentNumber,
        classLevel: freshStudent.classLevel,
        section: freshStudent.section,
        approvalStatus: (freshStudent as any).approvalStatus || 'PENDING',
        visibleCourses,
        xp
      },
      csrfToken: auth.student.csrfToken
    });
  } catch (err) {
    console.error('Student me error:', err);
    return NextResponse.json(
      {
        error: 'INTERNAL_SERVER_ERROR',
        message: 'Sunucuda beklenmeyen bir hata oluştu.'
      },
      { status: 500 }
    );
  }
}
