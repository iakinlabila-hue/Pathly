import { NextResponse } from 'next/server';

import { getStorageBucket } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase/server';

function readString(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const reportId = readString(formData, 'report_id');

    if (!reportId) {
      return NextResponse.json({ error: 'Missing report reference.' }, { status: 400 });
    }

    let fileUrl: string | null = null;
    const file = formData.get('file');

    if (file instanceof File && file.size > 0) {
      const storagePath = `${user.id}/submissions/${Date.now()}-${file.name}`;
      const bucket = getStorageBucket();
      const { error: uploadError } = await supabase.storage.from(bucket).upload(storagePath, file, {
        contentType: file.type || 'application/octet-stream',
      });

      if (!uploadError) {
        const { data } = supabase.storage.from(bucket).getPublicUrl(storagePath);
        fileUrl = data.publicUrl;
      }
    }

    const { error } = await supabase.from('project_submissions').insert({
      user_id: user.id,
      report_id: reportId,
      project_title: readString(formData, 'project_title'),
      project_description: readString(formData, 'project_description'),
      project_link: readString(formData, 'project_link') || null,
      file_url: fileUrl,
      notes: readString(formData, 'notes') || null,
      status: 'submitted',
    });

    if (error) {
      throw new Error(error.message);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Could not save your submission.',
      },
      { status: 500 },
    );
  }
}