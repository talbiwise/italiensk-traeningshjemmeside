import { createClient } from '@supabase/supabase-js'

// Projektets adresse og "publishable key". Nøglen er lavet til at ligge offentligt i en webside:
// Row Level Security sørger for, at hver bruger kun kan se og ændre sine egne data.
// Læg ALDRIG "secret"/"service_role"-nøglen her.
// Kan overstyres med VITE_SUPABASE_URL og VITE_SUPABASE_ANON_KEY (fx i .env.local).
const DEFAULT_URL = 'https://htrebopzczgeakcphtqz.supabase.co'
const DEFAULT_KEY = 'sb_publishable_-YOve9I2JePDdZ5MPNa6Gg_FNVPkgT_'

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || DEFAULT_URL
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || DEFAULT_KEY

// VITE_DEMO=1 slår Supabase fra (demo med lokal lagring), fx til test.
const demo = import.meta.env.VITE_DEMO === '1'

export const supabase = !demo && url && key ? createClient(url, key) : null
