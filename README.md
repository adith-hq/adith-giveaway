# ADITH Launch Giveaway

Giveaway site for the ADITH official opening — Saturday 2 January 2027, live online.

## How it works
1. Visitor joins the launch waitlist (+100 points) or signs in with ADITH ID.
2. Completing tasks (follow @sephrytech, join WhatsApp Channel, share flyer, daily check-in) earns points.
3. Picking a card costs 50 points. Behind 12 shuffled cards: airtime up to ₦1,000,
   a free Zerøbyte month, and empty cards. Win = prize is yours; empty = gone. Reshuffle each round.
4. Team loads real airtime PINs in the Team panel (bottom of page); won PINs are dispensed from the pool.

## Run locally
npm install && npm run dev

## Configuration (.env)
- VITE_ADITH_ID_ISSUER / VITE_ADITH_ID_CLIENT_ID — enables "Sign in with ADITH" (OIDC).
  Register this site as a client in ADITH ID admin and set redirect URI to <origin>/auth/callback.
- VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY — syncs waitlist joins to Supabase
  (run supabase/schema.sql first). Without these, the site runs in demo mode on localStorage.

## Before real prizes go live
- Move PIN dispensing server-side (Supabase Edge Function with service role) so PINs
  never ship to the browser. Current Team panel pool is for testing/small rounds.
- Verify task completion server-side if abuse appears.
