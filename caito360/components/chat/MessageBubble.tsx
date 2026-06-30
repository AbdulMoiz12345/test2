'use client'
import { useState } from 'react'
import { ChevronDown, ChevronUp, ThumbsUp, ThumbsDown, FileText } from 'lucide-react'
import type { Message } from '@/lib/types'

export function MessageBubble({ message, isStreaming }: { message: Message; isStreaming?: boolean }) {
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const [voted, setVoted] = useState<'up' | 'down' | null>(null)
  const isAssistant = message.role === 'assistant'

  return (
    <div className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[80%] ${isAssistant ? '' : 'flex flex-col items-end'}`}>
        {isAssistant && (
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-5 h-5 rounded bg-[#14B8C8] flex items-center justify-center">
              <span className="text-white text-[9px] font-bold">C</span>
            </div>
            <span className="text-[#8a96a8] text-xs">CAITO360</span>
          </div>
        )}

        <div className={`relative rounded px-4 py-3 text-sm leading-relaxed
          ${isAssistant
            ? `bg-[#F5F8FA] border border-[#eaf0f5] text-[#061F4A] ${isStreaming ? 'streaming-border' : ''}`
            : 'bg-[#eaf0f5] text-[#061F4A]'
          }`}
        >
          <div className="whitespace-pre-wrap">{message.content}</div>
          {isStreaming && (
            <span className="inline-block w-0.5 h-4 bg-[#14B8C8] ml-0.5 animate-pulse" />
          )}
        </div>

        {isAssistant && message.sources && message.sources.length > 0 && !isStreaming && (
          <div className="mt-2 w-full">
            <button
              onClick={() => setSourcesOpen(!sourcesOpen)}
              className="flex items-center gap-1.5 text-xs text-[#8a96a8] hover:text-[#061F4A] transition-colors"
            >
              <FileText className="w-3 h-3" />
              {message.sources.length} source{message.sources.length !== 1 ? 's' : ''}
              {sourcesOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
            {sourcesOpen && (
              <div className="mt-1.5 space-y-1">
                {message.sources.map((s, i) => (
                  <div key={i} className="flex items-start gap-2 px-3 py-2 bg-[#FFFFFF] border border-[#eaf0f5] rounded text-xs">
                    <FileText className="w-3 h-3 text-[#14B8C8] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[#061F4A] font-mono">{s.filename}</span>
                      <span className="text-[#8a96a8] ml-2">p.{s.page} · {s.section}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {isAssistant && !isStreaming && (
          <div className="flex items-center gap-1 mt-2">
            <button
              onClick={() => setVoted(voted === 'up' ? null : 'up')}
              className={`p-1 rounded transition-colors ${voted === 'up' ? 'text-[#38C92F]' : 'text-[#8a96a8] hover:text-[#061F4A]'}`}
            >
              <ThumbsUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => setVoted(voted === 'down' ? null : 'down')}
              className={`p-1 rounded transition-colors ${voted === 'down' ? 'text-[#EF4444]' : 'text-[#8a96a8] hover:text-[#061F4A]'}`}
            >
              <ThumbsDown className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
