import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ started: false, error: "Use POST" });

  try {
    const need = ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "KMS_SECRET"];
    for (const k of need) {
      if (!process.env[k]) return res.status(500).json({ started: false, error: `Missing env: ${k}` });
    }
    const anyLLM = !!process.env.OPENROUTER_API_KEY || !!process.env.GOOGLE_API_KEY;
    if (!anyLLM) return res.status(500).json({ started: false, error: "Missing OPENROUTER_API_KEY or GOOGLE_API_KEY" });

    // Hook: dispatch CI/Job here if desired
    return res.status(200).json({ started: true, mode: process.env.CREDENTIALS_SOURCE || "env" });
  } catch (e: any) {
    return res.status(500).json({ started: false, error: e?.message || "unknown" });
  }
}
