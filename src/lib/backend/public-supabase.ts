import { getSupabase } from './supabase-client';
import type { NewRequest } from './types';

export const ATTACHMENTS_BUCKET = 'request-attachments';

/** ASCII-only, length-limited file name for storage paths (the original name is kept in `attachment_name`). */
export function safeFileName(name: string): string {
  const dot = name.lastIndexOf('.');
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) : '';
  const base = (dot > 0 ? name.slice(0, dot) : name)
    .normalize('NFKD')
    .replace(/[^\w-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60) || 'file';
  return ext ? `${base}.${ext}` : base;
}

export async function supabaseSubmitRequest(request: NewRequest, attachment?: File | null): Promise<void> {
  const supabase = getSupabase();
  let attachment_path: string | null = null;
  let attachment_name: string | null = null;

  if (attachment) {
    const path = `requests/${request.id}/${safeFileName(attachment.name)}`;
    const { error } = await supabase.storage
      .from(ATTACHMENTS_BUCKET)
      .upload(path, attachment, { upsert: false, contentType: attachment.type || undefined });
    if (error) throw error;
    attachment_path = path;
    attachment_name = attachment.name.slice(0, 200);
  }

  // No `.select()`: visitors may insert a request but can never read requests back.
  const { error } = await supabase.from('requests').insert({ ...request, attachment_path, attachment_name });
  if (error) throw error;
}
