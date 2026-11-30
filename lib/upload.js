// Unit III: File upload. Validates, then stores in Supabase Storage (bucket "records") or keeps metadata only (mock mode).
import { supabase, hasSupabase } from './supabase';
import { FILE_MAX, FILE_TYPES } from './validate';

export async function saveFile(file) {
  if (!file || typeof file === 'string' || file.size === 0) return null;
  if (file.size > FILE_MAX) throw new Error('File too large (max 5 MB).');
  if (!FILE_TYPES.includes(file.type)) throw new Error('Only PDF, PNG or JPG files are allowed.');
  let file_url = null;
  if (hasSupabase) {
    const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
    const { error } = await supabase.storage.from('records').upload(path, new Uint8Array(await file.arrayBuffer()), { contentType: file.type });
    if (error) throw new Error(error.message);
    file_url = supabase.storage.from('records').getPublicUrl(path).data.publicUrl;
  }
  return { file_name: file.name, file_size: file.size, file_url };
}
