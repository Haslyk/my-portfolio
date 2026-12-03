import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/akademi/services/sessionService';
import {
  GP_CURRICULUM_WEEKS,
  exportGpCurriculumToMarkdown
} from '@/lib/akademi/gorsel-programlama/curriculum';

export async function GET(req: NextRequest) {
  const auth = await getAuthenticatedAdmin(req);
  if (!auth.ok) return auth.response;

  const url = new URL(req.url);
  const mdWeek = url.searchParams.get('markdownWeek');
  if (mdWeek !== null) {
    const markdown = exportGpCurriculumToMarkdown(Number(mdWeek));
    return NextResponse.json({ markdown });
  }

  return NextResponse.json({ weeks: GP_CURRICULUM_WEEKS });
}
