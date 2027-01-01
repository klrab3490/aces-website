import { supabase } from "@/lib/supabase";

export async function uploadImage(file, folder) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const key = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(key, file, {
    contentType: file.type,
    cacheControl: "31536000",
  });
  if (error) throw error;
  return supabase.storage.from("media").getPublicUrl(key).data.publicUrl;
}
