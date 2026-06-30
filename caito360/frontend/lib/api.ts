// ─────────────────────────────────────────────────────────────────
// SWITCH POINT: this is the only file that decides mock vs real backend.
// Every page/component imports `api` from here and never touches
// api.mock.ts or api.live.ts directly.
//
// To go live once the backend exists:
//   set NEXT_PUBLIC_API_MODE=live in .env.local
//   set NEXT_PUBLIC_API_URL=https://your-backend-url
// ─────────────────────────────────────────────────────────────────
import { mockApi } from './api.mock'
import { liveApi } from './api.live'

export const api = process.env.NEXT_PUBLIC_API_MODE === 'live' ? liveApi : mockApi
