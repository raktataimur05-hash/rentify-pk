/* =====================================================================
   RENTIFY PK  -  LIVE CONFIGURATION   (the ONLY file you edit)
   Fill the two values below, save, upload. Nothing else needs changing.

   WHERE TO FIND THEM:  Supabase dashboard > your project > Project Settings > API
     SUPABASE_URL       = "Project URL"                    e.g. https://abcdefghijklmnopqrst.supabase.co
     SUPABASE_ANON_KEY  = "anon" / "public" key (or the "publishable" key)

   SAFE TO PUBLISH: the anon/publishable key is public by design. Your data is protected
   by the database rules you already tested (RLS + approval functions).
   NEVER PUT HERE: any "secret" / admin key, database password or JWT secret.
   If you are unsure which key is which, open  check.html  after uploading: it tells you.

   Leave MODE as 'production'. Empty values = the app shows "Configuration required"
   and offers no demo login (safe default).
   ===================================================================== */
window.RENTIFY_CONFIG = {
  MODE: 'production',
  SUPABASE_URL: 'https://yaataxqiuexcemvbbznk.supabase.co',   // Project URL (base URL, no trailing slash, no /rest/v1)
  SUPABASE_ANON_KEY: 'sb_publishable_4jgTTRHTXD7FPwaFzSkxYw_Riu58QWa'   // publishable (public) key - safe in the browser
  // Google sign-in returns to the folder this page is in (https://raktataimur05-hash.github.io/rentify-pk/) automatically.
  // Optional override (same site only, must include the folder):  , OAUTH_REDIRECT_TO: 'https://raktataimur05-hash.github.io/rentify-pk/'
};
