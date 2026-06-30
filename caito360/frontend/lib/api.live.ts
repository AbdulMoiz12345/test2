import type { ApiClient } from './api-types'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options?.headers ?? {}) },
    ...options,
  })
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`)
  }
  return res.json()
}

export const liveApi: ApiClient = {
  getMe: () => request('/me'),

  getDashboard: () => request('/dashboard'),

  getDocuments: () => request('/documents'),

  getDocumentStatus: (id) => request(`/documents/${id}/status`),

  getUploadUrl: (filename) =>
    request('/documents/upload-url', {
      method: 'POST',
      body: JSON.stringify({ filename }),
    }),

  postChat: (message, conversationId) =>
    request('/chat', {
      method: 'POST',
      body: JSON.stringify({ message, conversationId }),
    }),

  getConversations: () => request('/conversations'),

  getConversation: (id) => request(`/conversations/${id}`),

  getInsights: () => request('/insights'),

  getUsers: () => request('/users'),
}
