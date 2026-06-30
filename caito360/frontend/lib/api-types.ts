// ─────────────────────────────────────────────────────────────────
// This interface is the CONTRACT between frontend and backend.
// Both lib/api.mock.ts and lib/api.live.ts must implement it exactly.
// If you add/change a method here, update both implementations.
// This file (plus backend/API_CONTRACT.md) is what your backend
// teammate should build against — they don't need the frontend repo.
// ─────────────────────────────────────────────────────────────────
import type {
  MeResponse,
  Document,
  Insight,
  Message,
  Conversation,
  TeamUser,
} from './types'

export interface ApiClient {
  getMe(): Promise<MeResponse>

  getDashboard(): Promise<{
    insights: Insight[]
    documents: Document[]
    plan: { id: string; name: string }
    usage: { documents: number; questions: number }
  }>

  getDocuments(): Promise<{ documents: Document[] }>

  getDocumentStatus(id: string): Promise<Document>

  getUploadUrl(filename: string): Promise<{ uploadUrl: string; documentId: string }>

  postChat(message?: string, conversationId?: string): Promise<{
    content: string
    sources?: Message['sources']
    messageId: string
  }>

  getConversations(): Promise<{ conversations: Conversation[] }>

  getConversation(id: string): Promise<{ conversation: Conversation; messages: Message[] }>

  getInsights(): Promise<{ insights: Insight[] }>

  getUsers(): Promise<{ users: TeamUser[] }>
}
