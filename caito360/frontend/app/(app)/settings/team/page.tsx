'use client'
export const dynamic = 'force-dynamic'
import { useEffect, useState } from 'react'
import { UserPlus, MoreHorizontal, Shield } from 'lucide-react'
import { api } from '@/lib/api'
import { Topbar } from '@/components/layout/Topbar'
import { RoleGate } from '@/components/shared/RoleGate'
import { Button } from '@/components/shared/Button'
import type { TeamUser } from '@/lib/types'

const roleColor: Record<string, string> = {
  owner: 'text-[#14B8C8]',
  admin: 'text-[#12C7D9]',
  manager: 'text-[#F59E0B]',
  member: 'text-[#8a96a8]',
  viewer: 'text-[#8a96a8]',
}

function timeAgo(dateStr: string | null) {
  if (!dateStr) return 'Never'
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000)
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

export default function TeamPage() {
  const [users, setUsers] = useState<TeamUser[]>([])
  const [loading, setLoading] = useState(true)
  const [showInvite, setShowInvite] = useState(false)
  const [inviteForm, setInviteForm] = useState({ email: '', role: 'member', department: '' })

  useEffect(() => {
    api.getUsers().then(d => { setUsers(d.users); setLoading(false) })
  }, [])

  const active = users.filter(u => u.status === 'active')
  const invited = users.filter(u => u.status === 'invited')

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <Topbar title="Team" />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <RoleGate capability="manage_users" fallback={
          <div className="flex items-center gap-3 p-4 border border-[#eaf0f5] rounded bg-[#F5F8FA] text-[#8a96a8] text-sm">
            <Shield className="w-4 h-4 flex-shrink-0" />
            You don&apos;t have permission to manage team members.
          </div>
        }>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-[#061F4A] font-semibold mb-0.5">Team Members</h2>
              <p className="text-[#8a96a8] text-xs">{active.length} active · {invited.length} pending</p>
            </div>
            <Button onClick={() => setShowInvite(true)}>
              <UserPlus className="w-3.5 h-3.5" />
              Invite member
            </Button>
          </div>

          {/* Members table */}
          <div className="border border-[#eaf0f5] rounded overflow-x-auto mb-6">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-[#eaf0f5]">
                  {['Member', 'Role', 'Department', 'Last active', 'Status', ''].map(h => (
                    <th key={h} className="text-left px-4 py-2.5 text-[#8a96a8] text-xs font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? [1,2,3].map(i => (
                  <tr key={i} className="border-b border-[#eaf0f5]">
                    {[1,2,3,4,5,6].map(j => <td key={j} className="px-4 py-3"><div className="h-3 bg-[#eaf0f5] rounded animate-pulse" /></td>)}
                  </tr>
                )) : active.map(user => (
                  <tr key={user.id} className="border-b border-[#eaf0f5] last:border-0 hover:bg-[#eaf0f5]/20 group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#eaf0f5] flex items-center justify-center text-xs font-semibold text-[#061F4A] flex-shrink-0">
                          {user.fullName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-[#061F4A] text-sm">{user.fullName}</div>
                          <div className="text-[#8a96a8] text-xs">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-mono capitalize ${roleColor[user.role]}`}>{user.role}</span>
                    </td>
                    <td className="px-4 py-3 text-[#8a96a8] text-xs capitalize">{user.department}</td>
                    <td className="px-4 py-3 text-[#8a96a8] text-xs font-mono">{timeAgo(user.lastLoginAt)}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-xs text-[#38C92F]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38C92F]" />
                        Active
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="p-1.5 text-[#8a96a8] hover:text-[#061F4A] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all">
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pending invitations */}
          {invited.length > 0 && (
            <div>
              <h3 className="text-[#8a96a8] text-xs font-medium uppercase tracking-wide mb-3">Pending Invitations</h3>
              <div className="border border-[#eaf0f5] rounded overflow-x-auto">
                <table className="w-full min-w-[480px]">
                  <tbody>
                    {invited.map(user => (
                      <tr key={user.id} className="border-b border-[#eaf0f5] last:border-0">
                        <td className="px-4 py-3">
                          <div className="text-[#061F4A] text-sm">{user.fullName}</div>
                          <div className="text-[#8a96a8] text-xs">{user.email}</div>
                        </td>
                        <td className="px-4 py-3 text-[#8a96a8] text-xs capitalize font-mono">{user.role}</td>
                        <td className="px-4 py-3">
                          <span className="text-xs text-[#F59E0B]">Invitation pending</span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-xs text-[#EF4444] hover:underline">Revoke</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </RoleGate>
      </div>

      {/* Invite modal */}
      {showInvite && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-[#F5F8FA] border border-[#eaf0f5] rounded-lg w-full max-w-sm p-6">
            <h2 className="text-[#061F4A] font-semibold mb-5">Invite team member</h2>
            <div className="space-y-3 mb-5">
              <div>
                <label className="block text-xs text-[#8a96a8] mb-1.5">Email address</label>
                <input type="email" value={inviteForm.email} onChange={e => setInviteForm({...inviteForm, email: e.target.value})}
                  placeholder="colleague@company.com"
                  className="w-full bg-[#FFFFFF] border border-[#eaf0f5] rounded px-3 py-2 text-sm text-[#061F4A] placeholder:text-[#8a96a8] focus:outline-none focus:border-[#14B8C8]/50" />
              </div>
              <div>
                <label className="block text-xs text-[#8a96a8] mb-1.5">Role</label>
                <select value={inviteForm.role} onChange={e => setInviteForm({...inviteForm, role: e.target.value})}
                  className="w-full bg-[#FFFFFF] border border-[#eaf0f5] rounded px-3 py-2 text-sm text-[#061F4A] focus:outline-none focus:border-[#14B8C8]/50">
                  {['admin', 'manager', 'member', 'viewer'].map(r => <option key={r} value={r} className="capitalize">{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#8a96a8] mb-1.5">Department</label>
                <select value={inviteForm.department} onChange={e => setInviteForm({...inviteForm, department: e.target.value})}
                  className="w-full bg-[#FFFFFF] border border-[#eaf0f5] rounded px-3 py-2 text-sm text-[#061F4A] focus:outline-none focus:border-[#14B8C8]/50">
                  <option value="">Select department</option>
                  {['Finance', 'Sales', 'HR', 'Marketing', 'Operations'].map(d => <option key={d} value={d.toLowerCase()}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => setShowInvite(false)}>Cancel</Button>
              <Button onClick={() => setShowInvite(false)}>Send invite</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
