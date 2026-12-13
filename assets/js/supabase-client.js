// Division's public Supabase client.
// This is a publishable browser key. Never put a service_role/secret key here.
const DIVISION_SUPABASE_URL = "https://abjiexysxihygcbjfkok.supabase.co";
const DIVISION_SUPABASE_KEY = "sb_publishable_2xLD_b2JsOtt1BR4h_vD_Q_VrOqKxXr";

window.divisionSupabase = window.supabase.createClient(
    DIVISION_SUPABASE_URL,
    DIVISION_SUPABASE_KEY,
    {
        auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true
        }
    }
);
