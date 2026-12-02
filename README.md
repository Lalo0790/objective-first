# Objective First
B1 → B2 First (FCE) practice for adults, by Teacher Lalo. **5 exercises a week, Monday–Friday**, teacher review every **Friday**.
- Static app (no build) → GitHub Pages. Same architecture as `objective-ket` (same Supabase project, separate `fce_*` tables, bucket `fce-speaking`, RLS). Schema: `sql/schema.sql`.
- Logins: `/home/box/private/objective-first.txt` (never commit). Usernames map to `<user>@objective-first.app`. Teacher: `lalo`.
- No placement test. A student's starting point is `fce_profiles.diagnostic` (score, level, target, weak points), shown on the teacher panel and in Progreso.
- Plan: `content/weekN.js`. Each task can set `skill` (reading, use, listening, writing, speaking), `skills` and `label`. Weeks 1–2 target the diagnostic weak points, then First parts (see `ROADMAP` in `plan.js`).
- Listening audio: `python3 tools/gen_audio.py` (scripts live in the content files).
- New user: `python3 tools/mkuser.py <user> "<Name>" <student|teacher> [start_date] [--reuse-ket <ket_user>] [--diag file.json]`.
- Checks: `node tools/validate.mjs`.
