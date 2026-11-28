import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

export const runtime = "nodejs";

const MAX_FILE = 4 * 1024 * 1024; // Vercel limita el cuerpo de la petición a ~4,5 MB
const ALLOWED = /^(image\/(jpeg|png|webp|gif|heic|heif)|application\/pdf)$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Petición no válida." }, { status: 400 });
  }

  // Honeypot: si un bot rellena este campo, fingimos éxito y no guardamos nada
  if (str(form.get("website"), 200)) return NextResponse.json({ ok: true });

  const lead = {
    name: str(form.get("name"), 120),
    company: str(form.get("company"), 160) || null,
    email: str(form.get("email"), 200).toLowerCase(),
    phone: str(form.get("phone"), 40) || null,
    type: str(form.get("type"), 60) || null,
    message: str(form.get("message"), 4000),
  };

  if (!lead.name || !EMAIL.test(lead.email) || lead.message.length < 10) {
    return NextResponse.json({ error: "Revisa nombre, email y mensaje (mín. 10 caracteres)." }, { status: 422 });
  }
  if (form.get("privacy") !== "on") {
    return NextResponse.json({ error: "Debes aceptar la política de privacidad." }, { status: 422 });
  }

  const supabase = supabaseServer();
  if (!supabase) {
    console.warn("[contact] Supabase no configurado. Consulta recibida:", lead);
    return NextResponse.json(
      { error: "El formulario aún no está conectado. Escríbenos por email o WhatsApp mientras tanto." },
      { status: 503 },
    );
  }

  // Adjunto opcional → Storage (bucket privado "lead-files")
  let file_path: string | null = null;
  const file = form.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE) return NextResponse.json({ error: "El archivo supera 4 MB." }, { status: 413 });
    if (!ALLOWED.test(file.type)) return NextResponse.json({ error: "Formato de archivo no permitido." }, { status: 415 });

    const safe = file.name.toLowerCase().replace(/[^a-z0-9.\-_]+/g, "-").slice(-80);
    file_path = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safe}`;
    const { error } = await supabase.storage.from("lead-files").upload(file_path, file, { contentType: file.type });
    if (error) {
      console.error("[contact] upload", error);
      file_path = null; // no bloqueamos la consulta por el adjunto
    }
  }

  const { error } = await supabase.from("leads").insert({ ...lead, file_path, source: "web" });
  if (error) {
    console.error("[contact] insert", error);
    return NextResponse.json({ error: "No se pudo guardar tu consulta. Inténtalo de nuevo." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
