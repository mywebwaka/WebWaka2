# WebWaka2 — Clean Bootstrap (Supabase + Pages API)

**Generated:** 2025-08-15T14:16:17.211422 UTC

Minimal, reliable starter that deploys cleanly on brand‑new GitHub, Vercel, and Supabase accounts.
Uses **Pages Router API** (stable on Vercel) and **ENV‑ONLY** secrets so you can start immediately.
Switch to a DB vault later if desired.

---

## 0) Create fresh accounts
- **GitHub**: new repo `WebWaka2` (private recommended).
- **Supabase**: new project → **Settings → API**: copy **Project URL**, **Secret key (service role)**, **Publishable key (anon)**.
- **Vercel**: you'll import the repo after pushing code.

---

## 1) Push code to GitHub (browser only)
1. Download this ZIP and unzip locally.
2. Open your empty `WebWaka2` repo on GitHub → **Add file → Upload files**.
3. Drag‑drop **all folders/files** from the unzipped folder (keep structure).
4. Commit with message: `WebWaka2 initial bootstrap`.

You should see in GitHub: `pages/api/diag.ts`, `pages/api/orchestrate/start.ts`, `app/(admin)/admin/start/page.tsx`, `app/page.tsx`, etc.

---

## 2) Import into Vercel & set env vars (Production first)
1. Vercel → **Add New → Project → Import Git Repository** → select `WebWaka2`.
2. Project → **Settings → Git** → **Production Branch = main**.
3. Project → **Settings → Environment Variables** → switch **Scope = Production**.
4. Add these (names must match exactly), then **Save**:

```
CREDENTIALS_SOURCE = env
SUPABASE_URL = https://<your>.supabase.co
SUPABASE_SERVICE_ROLE_KEY = <Supabase Secret/Service role>
KMS_SECRET = <32-char random string>

# At least one (both OK):
OPENROUTER_API_KEY = <or_...>
GOOGLE_API_KEY = <AIza...>

# Optional for later:
SUPABASE_ANON_KEY = <Publishable key>
PAYSTACK_SECRET_KEY = ...
FLUTTERWAVE_SECRET_KEY = ...
TERMII_API_KEY = ...
```

5. Go to **Deployments** → open latest **Production** → **⋯ → Redeploy** (applies env vars).

---

## 3) Verify live & start the run
- Open **`/api/diag`** on your Production domain (e.g., `https://webwaka2.vercel.app/api/diag`).
  - Expect JSON with `"env":"production"` and `has_*: true` for required vars.
- Open **`/admin/start`** and click **Start**.
  - Expect alert: `{"started": true, "mode": "env"}`.
- Watch **Vercel → Deployments → Runtime Logs** for POSTs to `/api/orchestrate/start` (status 200).

---

## 4) Common fixes
- **404 on `/api/diag`** → deploy doesn't include files. Make tiny edit in README and commit to `main` to force redeploy.
- **Missing env** in JSON → add that var under **Production** envs → **Save** → **Redeploy** → refresh `/api/diag`.
- **Wrong Supabase URL** → must end with `.supabase.co` (not `.com`). Copy from Supabase **Settings → API**.
- **No redeploy after env change** → open latest Production deploy → **⋯ → Redeploy**.

---

## 5) (Optional) Move to DB vault later
- Run `sql/credentials.sql` in Supabase.
- Set `CREDENTIALS_SOURCE=db` in Vercel (Production & Preview) and redeploy.
- Build Admin → Credentials save/read as needed.

Good luck — this path is intentionally minimal and robust.
