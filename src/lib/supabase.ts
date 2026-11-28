import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Cliente de Supabase para el servidor (route handlers / server actions).
 *
 * Usa la clave publishable: gracias a las políticas RLS de
 * supabase/migrations/0001_leads.sql solo puede INSERTAR consultas y SUBIR
 * adjuntos, nunca leerlos. Si defines SUPABASE_SERVICE_ROLE_KEY se usa esa.
 */
export function supabaseServer() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
