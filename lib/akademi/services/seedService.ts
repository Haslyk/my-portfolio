import { PrismaClient } from '@prisma/client';
import { AKADEMI_COURSES_CATALOG } from '@/lib/akademi/shared';
import { CURRICULUM_WEEKS } from '@/lib/akademi/shared/curriculum';
import { PUBLIC_CURRICULUM_WEEKS } from '@/lib/akademi/pc-donanimi/curriculum';
import { GP_CURRICULUM_WEEKS } from '@/lib/akademi/gorsel-programlama/curriculum';

export async function seedCurriculum(prisma: PrismaClient, force = false) {
  // Fast-path: if curriculum & courses are already seeded in DB, skip 50+ sequential upserts on serverless cold starts
  if (!force) {
    const [courseCount, activityCount, agW2Check, agW3Check, agW3QCheck] = await Promise.all([
      prisma.courseSetting.count(),
      prisma.activity.count(),
      prisma.activity.findFirst({
        where: { courseCode: 'ag-temelleri', code: 'W2-A2' },
        select: { contentVersion: true }
      }),
      prisma.activity.findFirst({
        where: { courseCode: 'ag-temelleri', code: 'W3-A2' },
        select: { contentVersion: true }
      }),
      prisma.activity.findFirst({
        where: { courseCode: 'ag-temelleri', code: 'W3-Q' },
        select: { contentVersion: true }
      })
    ]);
    if (
      courseCount >= AKADEMI_COURSES_CATALOG.length &&
      activityCount >= 65 &&
      (agW2Check?.contentVersion ?? 1) >= 2 &&
      (agW3Check?.contentVersion ?? 1) >= 2 &&
      (agW3QCheck?.contentVersion ?? 1) >= 2
    ) {
      return;
    }
  }

  // 1) Seed 3 Courses in CourseSetting (always keep title and isReady synced with catalog)
  for (const course of AKADEMI_COURSES_CATALOG) {
    const existingCourse = await prisma.courseSetting.findUnique({
      where: { code: course.code }
    });
    if (!existingCourse) {
      await prisma.courseSetting.create({
        data: {
          code: course.code,
          title: course.title,
          defaultVisible: course.defaultVisible,
          isReady: course.isReady
        }
      });
    } else if (
      existingCourse.isReady !== course.isReady ||
      existingCourse.title !== course.title
    ) {
      await prisma.courseSetting.update({
        where: { code: course.code },
        data: {
          title: course.title,
          isReady: course.isReady
        }
      });
    }
  }

  // 2) Seed 5 weeks & 20 activities for Ağ Temelleri ('ag-temelleri')
  for (const weekData of CURRICULUM_WEEKS) {
    const week = await prisma.week.upsert({
      where: {
        courseCode_order: {
          courseCode: 'ag-temelleri',
          order: weekData.order
        }
      },
      update: {
        title: weekData.title
      },
      create: {
        courseCode: 'ag-temelleri',
        order: weekData.order,
        title: weekData.title,
        isAdminUnlocked: weekData.order === 1
      }
    });

    for (const actData of weekData.activities) {
      await prisma.activity.upsert({
        where: { code: actData.code },
        update: {
          courseCode: 'ag-temelleri',
          weekId: week.id,
          orderInWeek: actData.orderInWeek,
          title: actData.title,
          type: actData.category,
          widgetType: actData.config.widgetType,
          required: actData.required,
          expectedSeconds: actData.expectedSeconds,
          allocatedSeconds: actData.allocatedSeconds,
          contentVersion: actData.contentVersion
        },
        create: {
          courseCode: 'ag-temelleri',
          code: actData.code,
          weekId: week.id,
          orderInWeek: actData.orderInWeek,
          title: actData.title,
          type: actData.category,
          widgetType: actData.config.widgetType,
          required: actData.required,
          expectedSeconds: actData.expectedSeconds,
          allocatedSeconds: actData.allocatedSeconds,
          contentVersion: actData.contentVersion
        }
      });
    }
  }

  // 3) Seed 5 weeks & 20 activities for Bilgisayar Donanımı ('pc-donanimi')
  for (const weekDef of PUBLIC_CURRICULUM_WEEKS) {
    const week = await prisma.week.upsert({
      where: {
        courseCode_order: {
          courseCode: 'pc-donanimi',
          order: weekDef.order
        }
      },
      update: {
        title: weekDef.title
      },
      create: {
        courseCode: 'pc-donanimi',
        order: weekDef.order,
        title: weekDef.title,
        isAdminUnlocked: weekDef.order === 1
      }
    });

    for (let idx = 0; idx < weekDef.activities.length; idx++) {
      const actDef = weekDef.activities[idx];
      const mappedType =
        actDef.type === 'application'
          ? 'REQUIRED_ACTIVITY'
          : actDef.type === 'quiz'
          ? 'QUIZ'
          : 'HOMEWORK';

      await prisma.activity.upsert({
        where: { code: actDef.code },
        update: {
          courseCode: 'pc-donanimi',
          weekId: week.id,
          orderInWeek: idx + 1,
          title: actDef.title,
          type: mappedType,
          widgetType: actDef.widgetType,
          required: actDef.required,
          expectedSeconds: actDef.expectedSeconds,
          allocatedSeconds: actDef.allocatedSeconds,
          contentVersion: 1
        },
        create: {
          courseCode: 'pc-donanimi',
          code: actDef.code,
          weekId: week.id,
          orderInWeek: idx + 1,
          title: actDef.title,
          type: mappedType,
          widgetType: actDef.widgetType,
          required: actDef.required,
          expectedSeconds: actDef.expectedSeconds,
          allocatedSeconds: actDef.allocatedSeconds,
          contentVersion: 1
        }
      });
    }
  }

  // 4) Seed 5 weeks & 25 activities for Görsel Programlama ('gorsel-programlama')
  for (const gpWeek of GP_CURRICULUM_WEEKS) {
    const week = await prisma.week.upsert({
      where: {
        courseCode_order: {
          courseCode: 'gorsel-programlama',
          order: gpWeek.order
        }
      },
      update: {
        title: gpWeek.title
      },
      create: {
        courseCode: 'gorsel-programlama',
        order: gpWeek.order,
        title: gpWeek.title,
        isAdminUnlocked: gpWeek.order === 1
      }
    });

    for (const actDef of gpWeek.activities) {
      await prisma.activity.upsert({
        where: { code: actDef.code },
        update: {
          courseCode: 'gorsel-programlama',
          weekId: week.id,
          orderInWeek: actDef.orderInWeek,
          title: actDef.title,
          type: 'REQUIRED_ACTIVITY',
          widgetType: actDef.widgetType,
          required: true,
          expectedSeconds: actDef.expectedSeconds,
          allocatedSeconds: actDef.allocatedSeconds,
          contentVersion: actDef.contentVersion
        },
        create: {
          courseCode: 'gorsel-programlama',
          code: actDef.code,
          weekId: week.id,
          orderInWeek: actDef.orderInWeek,
          title: actDef.title,
          type: 'REQUIRED_ACTIVITY',
          widgetType: actDef.widgetType,
          required: true,
          expectedSeconds: actDef.expectedSeconds,
          allocatedSeconds: actDef.allocatedSeconds,
          contentVersion: actDef.contentVersion
        }
      });
    }
  }
}
