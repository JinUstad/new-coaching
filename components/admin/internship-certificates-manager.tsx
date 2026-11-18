'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Award,
  Ban,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileBadge,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Printer,
  RefreshCw,
  Send,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react'
import {
  CERTIFICATE_DEFAULTS,
  CertificateInput,
  InternshipCertificate,
  REMARKS_MAX_LENGTH,
  VERIFICATION_PATH,
  buildVerificationUrl,
  computeDurationMonths,
  formatDuration,
  formatInternshipPeriod,
  formatLongDate,
  todayIsoDate,
  validateCertificateInput,
} from '@/lib/certificates/shared'

type Session = { configured: boolean; authenticated: boolean }

const EMPTY_FORM: CertificateInput = {
  candidate_name: '',
  candidate_email: '',
  candidate_phone: '',
  organization: CERTIFICATE_DEFAULTS.organization,
  certificate_type: CERTIFICATE_DEFAULTS.certificate_type,
  internship_domain: CERTIFICATE_DEFAULTS.internship_domain,
  internship_start_date: '',
  internship_end_date: '',
  manager_name: CERTIFICATE_DEFAULTS.manager_name,
  manager_designation: CERTIFICATE_DEFAULTS.manager_designation,
  manager_phone: CERTIFICATE_DEFAULTS.manager_phone,
  manager_remarks: '',
}

const inputCls =
  'w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-primary disabled:opacity-60'

async function api<T = any>(url: string, init?: RequestInit): Promise<{ ok: boolean; status: number; json: T & { error?: string; fields?: Record<string, string> } }> {
  const res = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    credentials: 'same-origin',
    cache: 'no-store',
  })
  const json = await res.json().catch(() => ({}))
  return { ok: res.ok, status: res.status, json }
}

function StatusBadge({ status }: { status: InternshipCertificate['status'] }) {
  const map = {
    draft: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
    issued: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    revoked: 'bg-red-500/10 border-red-500/30 text-red-300',
  } as const
  return (
    <span className={`px-2.5 py-0.5 rounded-full border text-xs font-semibold capitalize ${map[status]}`}>{status}</span>
  )
}

function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${wide ? 'max-w-6xl' : 'max-w-2xl'} rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl`}>
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800">
          <h3 className="text-base font-bold text-white">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 cursor-pointer" aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  )
}

// ── Login ─────────────────────────────────────────────────────────

function LoginPanel({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const res = await api('/api/admin/session', { method: 'POST', body: JSON.stringify({ password }) })
    setBusy(false)
    if (res.ok) {
      setPassword('')
      onSuccess()
    } else setError(res.json.error || 'Login failed.')
  }

  return (
    <div className="max-w-md mx-auto p-6 rounded-3xl bg-slate-900 border border-slate-800">
      <div className="flex items-center gap-3 mb-5">
        <span className="grid place-items-center w-10 h-10 rounded-xl bg-primary/15 text-primary">
          <KeyRound className="w-5 h-5" />
        </span>
        <div>
          <h3 className="text-base font-bold text-white">Administrator sign-in required</h3>
          <p className="text-xs text-slate-400">Certificate management is restricted to authorized administrators.</p>
        </div>
      </div>
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-300">
          Admin password
        </label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputCls}
          required
        />
        {error && (
          <p role="alert" className="text-xs text-red-400 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" /> {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !password}
          className="w-full px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {busy && <Loader2 className="w-4 h-4 animate-spin" />} Sign in
        </button>
      </form>
    </div>
  )
}

// ── Create / edit form ────────────────────────────────────────────

function CertificateForm({
  initial,
  certificate,
  onCancel,
  onSaved,
}: {
  initial: CertificateInput
  certificate?: InternshipCertificate
  onCancel: () => void
  onSaved: (c: InternshipCertificate) => void
}) {
  const [values, setValues] = useState<CertificateInput>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const set = (key: keyof CertificateInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }))

  const months =
    values.internship_start_date && values.internship_end_date
      ? computeDurationMonths(values.internship_start_date, values.internship_end_date)
      : 0

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError(null)
    const check = validateCertificateInput(values as unknown as Record<string, unknown>)
    if (!check.ok) {
      setErrors(check.errors)
      return
    }
    setErrors({})
    setBusy(true)
    const res = certificate
      ? await api(`/api/admin/certificates/${certificate.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ action: 'update', ...check.value }),
        })
      : await api('/api/admin/certificates', { method: 'POST', body: JSON.stringify(check.value) })
    setBusy(false)
    if (res.ok) onSaved(res.json.data)
    else {
      setServerError(res.json.error || 'Save failed.')
      if (res.json.fields) setErrors(res.json.fields)
    }
  }

  const field = (key: keyof CertificateInput, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`cert-${key}`} className="block text-xs font-semibold text-slate-300 mb-1">
        {label}
      </label>
      <input
        id={`cert-${key}`}
        value={values[key]}
        onChange={set(key)}
        aria-invalid={Boolean(errors[key])}
        className={`${inputCls} ${errors[key] ? 'border-red-500/60' : ''}`}
        {...props}
      />
      {errors[key] && <p className="text-[11px] text-red-400 mt-1">{errors[key]}</p>}
    </div>
  )

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <fieldset className="space-y-3">
        <legend className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">Intern details</legend>
        <div className="grid sm:grid-cols-2 gap-3">
          {field('candidate_name', 'Full name', { autoComplete: 'off' })}
          {field('candidate_email', 'Email', { type: 'email', autoComplete: 'off' })}
          {field('candidate_phone', 'Contact number', { inputMode: 'tel', autoComplete: 'off' })}
          {field('organization', 'Organization')}
          {field('certificate_type', 'Certificate type')}
          {field('internship_domain', 'Internship domain / role')}
          <div className="grid grid-cols-2 gap-3">
            {field('internship_start_date', 'Start date', { type: 'date' })}
            {field('internship_end_date', 'End date', { type: 'date' })}
          </div>
        </div>
        {months > 0 && (
          <p className="text-xs text-slate-400">
            Period: <span className="text-slate-200">{formatInternshipPeriod(values.internship_start_date, values.internship_end_date)}</span>
            {' · '}Total duration: <span className="text-slate-200">{formatDuration(months)}</span> (calculated)
          </p>
        )}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-[11px] font-bold uppercase tracking-wider text-primary mb-2">Authorized HR / Manager</legend>
        <div className="grid sm:grid-cols-3 gap-3">
          {field('manager_name', 'Name')}
          {field('manager_designation', 'Designation')}
          {field('manager_phone', 'Contact number', { inputMode: 'tel' })}
        </div>
        <div>
          <label htmlFor="cert-manager_remarks" className="block text-xs font-semibold text-slate-300 mb-1">
            Manager&apos;s remarks <span className="text-slate-500 font-normal">(required before issuing)</span>
          </label>
          <textarea
            id="cert-manager_remarks"
            rows={4}
            maxLength={REMARKS_MAX_LENGTH}
            value={values.manager_remarks}
            onChange={set('manager_remarks')}
            placeholder="Enter the manager's actual, approved remarks for this intern."
            className={`${inputCls} resize-y`}
          />
          <div className="flex justify-between mt-1">
            <p className="text-[11px] text-red-400">{errors.manager_remarks}</p>
            <p className="text-[11px] text-slate-500">
              {values.manager_remarks.length}/{REMARKS_MAX_LENGTH}
            </p>
          </div>
        </div>
      </fieldset>

      {serverError && (
        <p role="alert" className="text-xs text-red-400 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" /> {serverError}
        </p>
      )}

      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2 border-t border-slate-800">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700 cursor-pointer">
          Cancel
        </button>
        <button
          type="submit"
          disabled={busy}
          className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {busy && <Loader2 className="w-4 h-4 animate-spin" />}
          {certificate ? 'Save draft' : 'Create draft'}
        </button>
      </div>
      {!certificate && (
        <p className="text-[11px] text-slate-500">
          A unique employee ID (DFD-INT-YYYY-XXXX), certificate number and unguessable verification ID are generated
          securely on the server.
        </p>
      )}
    </form>
  )
}

// ── Main manager ──────────────────────────────────────────────────

export function InternshipCertificatesManager() {
  const [session, setSession] = useState<Session | null>(null)
  const [items, setItems] = useState<InternshipCertificate[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [view, setView] = useState<'certificates' | 'records'>('certificates')
  const [editor, setEditor] = useState<{ certificate?: InternshipCertificate } | null>(null)
  const [preview, setPreview] = useState<InternshipCertificate | null>(null)
  const [issuing, setIssuing] = useState<InternshipCertificate | null>(null)
  const [revoking, setRevoking] = useState<InternshipCertificate | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const loadSession = useCallback(async () => {
    const res = await api<Session>('/api/admin/session')
    setSession(res.ok ? { configured: res.json.configured, authenticated: res.json.authenticated } : { configured: false, authenticated: false })
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    const res = await api<{ data: InternshipCertificate[] }>('/api/admin/certificates')
    setLoading(false)
    if (res.status === 401) return setSession((s) => (s ? { ...s, authenticated: false } : s))
    if (!res.ok) return setError(res.json.error || 'Failed to load certificates.')
    setItems(res.json.data || [])
  }, [])

  useEffect(() => {
    loadSession()
  }, [loadSession])

  useEffect(() => {
    if (session?.authenticated) load()
  }, [session?.authenticated, load])

  const upsert = (c: InternshipCertificate) =>
    setItems((prev) => (prev.some((p) => p.id === c.id) ? prev.map((p) => (p.id === c.id ? c : p)) : [c, ...prev]))

  const logout = async () => {
    await api('/api/admin/session', { method: 'DELETE' })
    setItems([])
    setSession((s) => (s ? { ...s, authenticated: false } : s))
  }

  const runAction = async (c: InternshipCertificate, body: Record<string, unknown>) => {
    setBusyId(c.id)
    setError(null)
    const res = await api(`/api/admin/certificates/${c.id}`, { method: 'PATCH', body: JSON.stringify(body) })
    setBusyId(null)
    if (res.ok) {
      upsert(res.json.data)
      return true
    }
    setError(res.json.error || 'Action failed.')
    return false
  }

  const remove = async (c: InternshipCertificate) => {
    if (!confirm(`Delete the draft certificate for ${c.candidate_name}? This cannot be undone.`)) return
    setBusyId(c.id)
    const res = await api(`/api/admin/certificates/${c.id}`, { method: 'DELETE' })
    setBusyId(null)
    if (res.ok) setItems((prev) => prev.filter((p) => p.id !== c.id))
    else setError(res.json.error || 'Delete failed.')
  }

  const printPdf = (c: InternshipCertificate) => {
    const src = `/api/admin/certificates/${c.id}/pdf`
    const frame = document.createElement('iframe')
    frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;'
    frame.src = src
    frame.onload = () => {
      try {
        frame.contentWindow?.focus()
        frame.contentWindow?.print()
      } catch {
        window.open(src, '_blank', 'noopener')
      }
      setTimeout(() => frame.remove(), 60_000)
    }
    document.body.appendChild(frame)
  }

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const records = useMemo(() => items.filter((c) => c.status !== 'draft'), [items])
  const counts = useMemo(
    () => ({
      draft: items.filter((c) => c.status === 'draft').length,
      issued: items.filter((c) => c.status === 'issued').length,
      revoked: items.filter((c) => c.status === 'revoked').length,
    }),
    [items]
  )

  if (!session) {
    return (
      <div className="p-12 flex justify-center text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    )
  }

  if (!session.configured) {
    return (
      <div className="max-w-2xl mx-auto p-6 rounded-3xl bg-slate-900 border border-amber-500/30 space-y-3">
        <h3 className="text-base font-bold text-amber-300 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Certificate management is not configured
        </h3>
        <p className="text-sm text-slate-300">
          Set these server-side environment variables (e.g. in Vercel → Settings → Environment Variables) and redeploy:
        </p>
        <ul className="text-xs font-mono text-emerald-300 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
          <li>ADMIN_DASHBOARD_PASSWORD  (min. 12 characters)</li>
          <li>ADMIN_SESSION_SECRET      (random, min. 32 characters)</li>
          <li>SUPABASE_SERVICE_ROLE_KEY (already used by the site)</li>
        </ul>
        <p className="text-xs text-slate-400">
          Then run <span className="font-mono">supabase/migrations/20261118_internship_certificates.sql</span> in the Supabase SQL editor.
        </p>
      </div>
    )
  }

  if (!session.authenticated) return <LoginPanel onSuccess={loadSession} />

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center w-10 h-10 rounded-xl bg-primary/15 text-primary">
            <Award className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-white">Internship Certificates</h3>
            <p className="text-xs text-slate-400">
              {counts.draft} draft · {counts.issued} issued · {counts.revoked} revoked
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex p-1 rounded-xl bg-slate-950 border border-slate-800">
            {(['certificates', 'records'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${view === v ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {v === 'certificates' ? 'Certificates' : 'Verification Records'}
              </button>
            ))}
          </div>
          <button onClick={load} disabled={loading} className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:border-slate-600 cursor-pointer" title="Refresh">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => setEditor({})}
            className="px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> New Certificate
          </button>
          <button onClick={logout} className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer" title="Sign out">
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4" /> {error}
          </span>
          <button onClick={() => setError(null)} className="cursor-pointer" aria-label="Dismiss">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {view === 'certificates' && (
        <>
          {items.length === 0 && !loading ? (
            <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
              <FileBadge className="w-12 h-12 mx-auto text-slate-600 mb-3" />
              <p className="text-base font-semibold">No certificates yet</p>
              <p className="text-xs text-slate-500 mt-1">Create a draft, add the manager&apos;s remarks, preview it, then issue.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {items.map((c) => {
                const busy = busyId === c.id
                const verifyUrl = buildVerificationUrl(c.verification_id)
                return (
                  <div key={c.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-primary/30 transition-colors">
                    <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="text-base font-bold text-white">{c.candidate_name}</h4>
                          <StatusBadge status={c.status} />
                          {c.hardcoded && (
                            <span
                              className="px-2.5 py-0.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold"
                              title="Defined in lib/certificates/registry.ts (read-only here)"
                            >
                              Hardcoded
                            </span>
                          )}
                          <span className="text-xs text-slate-500">
                            {c.certificate_type} · {c.internship_domain}
                          </span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-400">
                          <span>
                            Employee ID: <span className="font-mono text-slate-200">{c.employee_id}</span>
                          </span>
                          <span>
                            Certificate No: <span className="font-mono text-slate-200">{c.certificate_number}</span>
                          </span>
                          <span>
                            Period: <span className="text-slate-200">{formatInternshipPeriod(c.internship_start_date, c.internship_end_date)}</span> ({formatDuration(c.duration_months)})
                          </span>
                          <span>
                            Issued: <span className="text-slate-200">{c.issue_date ? formatLongDate(c.issue_date) : '—'}</span>
                          </span>
                          <span className="sm:col-span-2 break-all">
                            Verification: <span className="font-mono text-slate-200">{c.verification_id}</span>
                          </span>
                        </div>
                        {c.status === 'draft' && !c.manager_remarks && (
                          <p className="text-[11px] text-amber-400 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> Manager&apos;s remarks required before issuing.
                          </p>
                        )}
                        {c.status === 'revoked' && c.revocation_reason && (
                          <p className="text-[11px] text-red-300">Revoked: {c.revocation_reason}</p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 xl:justify-end xl:max-w-md shrink-0">
                        <ActionButton icon={<Eye className="w-3.5 h-3.5" />} label="Preview" onClick={() => setPreview(c)} />
                        {c.status === 'draft' && (
                          <>
                            <ActionButton icon={<Pencil className="w-3.5 h-3.5" />} label="Edit" onClick={() => setEditor({ certificate: c })} />
                            <ActionButton
                              icon={<RefreshCw className="w-3.5 h-3.5" />}
                              label="New Employee ID"
                              disabled={busy}
                              onClick={() => runAction(c, { action: 'regenerate_employee_id' })}
                            />
                            <ActionButton
                              icon={<Send className="w-3.5 h-3.5" />}
                              label="Issue"
                              tone="success"
                              disabled={busy || !c.manager_remarks}
                              onClick={() => setIssuing(c)}
                            />
                            <ActionButton icon={<Trash2 className="w-3.5 h-3.5" />} label="Delete" tone="danger" disabled={busy} onClick={() => remove(c)} />
                          </>
                        )}
                        {c.status !== 'draft' && (
                          <>
                            <a
                              href={`/api/admin/certificates/${c.id}/pdf?download=1`}
                              className="px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
                            >
                              <Download className="w-3.5 h-3.5" /> Download PDF
                            </a>
                            <ActionButton icon={<Printer className="w-3.5 h-3.5" />} label="Print" onClick={() => printPdf(c)} />
                            <a
                              href={`${VERIFICATION_PATH}/${c.verification_id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 hover:border-slate-600"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> Verification Page
                            </a>
                            <ActionButton
                              icon={copied === c.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                              label={copied === c.id ? 'Copied' : 'Copy Link'}
                              onClick={() => copy(verifyUrl, c.id)}
                            />
                          </>
                        )}
                        {c.status === 'issued' && !c.hardcoded && (
                          <ActionButton icon={<Ban className="w-3.5 h-3.5" />} label="Revoke" tone="danger" disabled={busy} onClick={() => setRevoking(c)} />
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}

      {view === 'records' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-x-auto">
          <table className="w-full text-xs text-left min-w-[760px]">
            <thead className="text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Verification ID</th>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Certificate No.</th>
                <th className="px-4 py-3">Issued</th>
                <th className="px-4 py-3">Public status</th>
                <th className="px-4 py-3">Link</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No issued certificates yet. Drafts are never publicly verifiable.
                  </td>
                </tr>
              ) : (
                records.map((c) => (
                  <tr key={c.id} className="border-b border-slate-800/60 last:border-0">
                    <td className="px-4 py-3 font-mono text-slate-200">{c.verification_id}</td>
                    <td className="px-4 py-3 text-slate-200">{c.candidate_name}</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{c.certificate_number}</td>
                    <td className="px-4 py-3 text-slate-300">{formatLongDate(c.issue_date)}</td>
                    <td className="px-4 py-3">
                      {c.status === 'issued' ? (
                        <span className="inline-flex items-center gap-1 text-emerald-300">
                          <ShieldCheck className="w-3.5 h-3.5" /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-300">
                          <Ban className="w-3.5 h-3.5" /> Revoked
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <a
                        href={`${VERIFICATION_PATH}/${c.verification_id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1"
                      >
                        Open <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / edit */}
      {editor && (
        <Modal title={editor.certificate ? 'Edit draft certificate' : 'New internship certificate'} onClose={() => setEditor(null)}>
          <CertificateForm
            certificate={editor.certificate}
            initial={
              editor.certificate
                ? {
                    candidate_name: editor.certificate.candidate_name,
                    candidate_email: editor.certificate.candidate_email,
                    candidate_phone: editor.certificate.candidate_phone,
                    organization: editor.certificate.organization,
                    certificate_type: editor.certificate.certificate_type,
                    internship_domain: editor.certificate.internship_domain,
                    internship_start_date: editor.certificate.internship_start_date,
                    internship_end_date: editor.certificate.internship_end_date,
                    manager_name: editor.certificate.manager_name,
                    manager_designation: editor.certificate.manager_designation,
                    manager_phone: editor.certificate.manager_phone,
                    manager_remarks: editor.certificate.manager_remarks || '',
                  }
                : EMPTY_FORM
            }
            onCancel={() => setEditor(null)}
            onSaved={(c) => {
              upsert(c)
              setEditor(null)
            }}
          />
        </Modal>
      )}

      {/* Preview */}
      {preview && (
        <Modal title={`Certificate preview — ${preview.candidate_name}`} onClose={() => setPreview(null)} wide>
          <div className="space-y-3">
            {preview.status !== 'issued' && (
              <p className="text-xs text-amber-300 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                {preview.status === 'draft' ? 'Draft preview — watermarked and not valid until issued.' : 'This certificate has been revoked.'}
              </p>
            )}
            <div className="w-full aspect-[297/210] rounded-xl overflow-hidden border border-slate-800 bg-white hidden sm:block">
              <iframe
                title="Certificate PDF preview"
                src={`/api/admin/certificates/${preview.id}/pdf#view=Fit&toolbar=0&navpanes=0`}
                className="w-full h-full"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`/api/admin/certificates/${preview.id}/pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open PDF in new tab
              </a>
              <a
                href={`/api/admin/certificates/${preview.id}/pdf?download=1`}
                className="px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </a>
              <ActionButton icon={<Printer className="w-3.5 h-3.5" />} label="Print" onClick={() => printPdf(preview)} />
            </div>
          </div>
        </Modal>
      )}

      {issuing && (
        <IssueDialog
          certificate={issuing}
          onClose={() => setIssuing(null)}
          onConfirm={async (date) => {
            if (await runAction(issuing, { action: 'issue', issue_date: date })) setIssuing(null)
          }}
          busy={busyId === issuing.id}
        />
      )}

      {revoking && (
        <RevokeDialog
          certificate={revoking}
          onClose={() => setRevoking(null)}
          onConfirm={async (reason) => {
            if (await runAction(revoking, { action: 'revoke', reason })) setRevoking(null)
          }}
          busy={busyId === revoking.id}
        />
      )}
    </div>
  )
}

function ActionButton({
  icon,
  label,
  onClick,
  disabled,
  tone = 'default',
}: {
  icon: React.ReactNode
  label: string
  onClick: () => void
  disabled?: boolean
  tone?: 'default' | 'success' | 'danger'
}) {
  const tones = {
    default: 'bg-slate-800 border-slate-700 text-slate-200 hover:border-slate-600',
    success: 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500',
    danger: 'bg-red-500/10 border-red-500/30 text-red-300 hover:bg-red-500/20',
  }
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${tones[tone]}`}
    >
      {icon} {label}
    </button>
  )
}

function IssueDialog({
  certificate,
  onClose,
  onConfirm,
  busy,
}: {
  certificate: InternshipCertificate
  onClose: () => void
  onConfirm: (date: string) => void
  busy: boolean
}) {
  const today = todayIsoDate()
  const [date, setDate] = useState(today < certificate.internship_end_date ? certificate.internship_end_date : today)
  return (
    <Modal title="Issue certificate" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm text-slate-300">
          Issue the certificate for <span className="font-semibold text-white">{certificate.candidate_name}</span>? After
          issuing, all details are locked and the verification page at
        </p>
        <p className="text-xs font-mono break-all text-emerald-300 bg-slate-950 border border-slate-800 rounded-xl p-3">
          {buildVerificationUrl(certificate.verification_id)}
        </p>
        <p className="text-sm text-slate-300">will show it as <span className="text-emerald-300 font-semibold">Verified</span>.</p>
        <div>
          <label htmlFor="issue-date" className="block text-xs font-semibold text-slate-300 mb-1">
            Official issue date
          </label>
          <input id="issue-date" type="date" value={date} min={certificate.internship_end_date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
        </div>
        <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold cursor-pointer">
            Cancel
          </button>
          <button
            onClick={() => onConfirm(date)}
            disabled={busy || !date}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-500 disabled:opacity-50 flex items-center gap-2 cursor-pointer"
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />} Issue certificate
          </button>
        </div>
      </div>
    </Modal>
  )
}

function RevokeDialog({
  certificate,
  onClose,
  onConfirm,
  busy,
}: {
  certificate: InternshipCertificate
  onClose: () => void
  onConfirm: (reason: string) => void
  busy: boolean
}) {
  const [reason, setReason] = useState('')
  return (
    <Modal title="Revoke certificate" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm text-slate-300">
          Revoking <span className="font-mono text-white">{certificate.certificate_number}</span> ({certificate.candidate_name}) is
          permanent. Its verification page will immediately show <span className="text-red-300 font-semibold">Revoked — Not Valid</span>.
        </p>
        <div>
          <label htmlFor="revoke-reason" className="block text-xs font-semibold text-slate-300 mb-1">
            Reason (internal, not shown publicly)
          </label>
          <textarea id="revoke-reason" rows={3} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} className={inputCls} />
        </div>
        <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
          <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold cursor-pointer">
            Cancel
          </button>
          <button
            onClick={() => onConfirm(reason)}
            disabled={busy || reason.trim().length < 3}
            className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-500 disabled:opacity-50 flex items-center gap-2 cursor-pointer"
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />} Revoke permanently
          </button>
        </div>
      </div>
    </Modal>
  )
}
