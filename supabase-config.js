/* ==========================================
   LEARNHUB - SUPABASE CONFIGURATION
   ========================================== */

const SUPABASE_URL =
    "https://nwveurhhkabzanktlpoq.supabase.co";


const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_jdecRjAkf8PBgkEAyVa3YQ_9ViDkrte";


/* CREATE SUPABASE CLIENT */

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );