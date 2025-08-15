import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    env: process.env.VERCEL_ENV || process.env.NODE_ENV,
    has_SUPABASE_URL: !!process.env.SUPABASE_URL,
    has_SUPABASE_SERVICE_ROLE_KEY: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    has_KMS_SECRET: !!process.env.KMS_SECRET,
    has_OPENROUTER_API_KEY: !!process.env.OPENROUTER_API_KEY,
    has_GOOGLE_API_KEY: !!process.env.GOOGLE_API_KEY,
  });
}
