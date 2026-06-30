# CAITO360 Backend — API Contract

This folder is the placeholder for the real backend (FastAPI / Express / whatever
you choose). It doesn't depend on the frontend repo at all — build it against the
contract below and the frontend will plug in by flipping one env var
(`NEXT_PUBLIC_API_MODE=live`).

Source of truth for types: `frontend/lib/types.ts` and `frontend/lib/api-types.ts`
(`ApiClient` interface). If those change, update this doc.

Base URL: configurable via frontend's `NEXT_PUBLIC_API_URL` (default `http://localhost:8000`).
All responses are JSON. Auth: cookies (`credentials: 'include'` is already set frontend-side) —
adjust here if you'd rather use bearer tokens.

## Endpoints

### `GET /me`
Returns the current user/tenant/plan/usage.
```json
{
  "user": { "id": "", "email": "", "fullName": "", "role": "owner|admin|manager|member|viewer", "department": "", "branch": "" },
  "tenant": { "id": "", "name": "" },
  "plan": { "id": "", "name": "", "maxDocuments": 0, "maxQuestions": 0, "maxSeats": 0 },
  "usage": { "documents": 0, "questions": 0, "tokens": 0 }
}
```

### `GET /dashboard`
```json
{
  "insights": [ /* Insight[] */ ],
  "documents": [ /* Document[], most recent first */ ],
  "plan": { "id": "", "name": "" },
  "usage": { "documents": 0, "questions": 0 }
}
```

### `GET /documents`
```json
{ "documents": [ /* Document[] */ ] }
```
`Document`: `{ id, filename, status: "ready"|"processing"|"failed", docType, department, visibility, uploadedAt, pageCount, errorReason? }`

### `GET /documents/:id/status`
Returns the current processing status for a single doc (used for polling after upload).

### `POST /documents/upload-url`
Body: `{ "filename": "string" }`
Returns a pre-signed upload URL + the new document id.
```json
{ "uploadUrl": "https://...", "documentId": "doc-123" }
```

### `POST /chat`
Body: `{ "message": "string", "conversationId"?: "string" }`
```json
{ "content": "assistant reply text", "sources": [ /* Source[] */ ], "messageId": "msg-123" }
```
`Source`: `{ chunkId?, filename, page, section }`

### `GET /conversations`
```json
{ "conversations": [ { "id": "", "title": "" } ] }
```

### `GET /conversations/:id`
```json
{ "conversation": { "id": "", "title": "" }, "messages": [ /* Message[] */ ] }
```
`Message`: `{ id, role: "user"|"assistant", content, sources?, createdAt }`

### `GET /insights`
```json
{ "insights": [ /* Insight[] */ ] }
```
`Insight`: `{ id, category, title, body, severity: "high"|"medium"|"low", createdAt }`

### `GET /users`
```json
{ "users": [ /* TeamUser[] */ ] }
```
`TeamUser`: `{ id, fullName, email, role, department, status: "active"|"invited", lastLoginAt }`

## RBAC note
Roles: `owner > admin > manager > member > viewer`. Capability matrix currently
enforced client-side only (`frontend/lib/rbac.ts`). The real backend should
enforce the same rules server-side — don't rely on the frontend hiding buttons.
