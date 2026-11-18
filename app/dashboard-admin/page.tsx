'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Building2,
  Users,
  Search,
  Filter,
  RefreshCw,
  Download,
  Mail,
  Phone,
  MessageSquare,
  Globe,
  Trash2,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Code2,
  Copy,
  Check,
  AlertCircle,
  Eye,
  X,
  Sparkles,
  ChevronDown,
} from 'lucide-react'
import Link from 'next/link'
import { AgencyInquiry, ContactInquiry } from '@/lib/inquiry-service'
import { InternshipCertificatesManager } from '@/components/admin/internship-certificates-manager'

const SQL_SCHEMA = `-- DevForDevs Inquiries Database Schema
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

CREATE TABLE IF NOT EXISTS public.agency_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    agency_name TEXT NOT NULL,
    business_email TEXT NOT NULL,
    company_website TEXT,
    country TEXT NOT NULL,
    services JSONB DEFAULT '[]'::jsonb,
    project_volume TEXT DEFAULT '3-5 client projects / month',
    project_details TEXT,
    preferred_contact_method TEXT DEFAULT 'Email',
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'closed')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.contact_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'closed')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.agency_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert to agency_inquiries" ON public.agency_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert to contact_inquiries" ON public.contact_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow full access to agency_inquiries for service_role" ON public.agency_inquiries FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access to contact_inquiries for service_role" ON public.contact_inquiries FOR ALL USING (true) WITH CHECK (true);
`

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'agency' | 'contact' | 'sql' | 'certificates'>('all')
  const [agencyList, setAgencyList] = useState<AgencyInquiry[]>([])
  const [contactList, setContactList] = useState<ContactInquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedInquiry, setSelectedInquiry] = useState<{ type: 'agency' | 'contact'; data: any } | null>(null)
  const [copiedSql, setCopiedSql] = useState(false)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  // Fetch data
  const fetchData = async () => {
    setLoading(true)
    try {
      const [agencyRes, contactRes] = await Promise.all([
        fetch('/api/agency-inquiry'),
        fetch('/api/contact-inquiry'),
      ])

      const agencyJson = await agencyRes.json()
      const contactJson = await contactRes.json()

      if (agencyJson.success) setAgencyList(agencyJson.data || [])
      if (contactJson.success) setContactList(contactJson.data || [])
    } catch (err) {
      console.error('Error fetching admin dashboard inquiries:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Handle status update
  const handleUpdateStatus = async (type: 'agency' | 'contact', id: string, newStatus: string) => {
    setUpdatingId(id)
    try {
      const endpoint = type === 'agency' ? '/api/agency-inquiry' : '/api/contact-inquiry'
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      })
      const json = await res.json()
      if (json.success) {
        if (type === 'agency') {
          setAgencyList((prev) =>
            prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
          )
        } else {
          setContactList((prev) =>
            prev.map((item) => (item.id === id ? { ...item, status: newStatus as any } : item))
          )
        }
        if (selectedInquiry && selectedInquiry.data.id === id) {
          setSelectedInquiry({
            type,
            data: { ...selectedInquiry.data, status: newStatus },
          })
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err)
    } finally {
      setUpdatingId(null)
    }
  }

  // Handle delete
  const handleDelete = async (type: 'agency' | 'contact', id: string) => {
    if (!confirm('Are you sure you want to delete this inquiry record?')) return
    try {
      const endpoint = type === 'agency' ? `/api/agency-inquiry?id=${id}` : `/api/contact-inquiry?id=${id}`
      const res = await fetch(endpoint, { method: 'DELETE' })
      const json = await res.json()
      if (json.success) {
        if (type === 'agency') {
          setAgencyList((prev) => prev.filter((item) => item.id !== id))
        } else {
          setContactList((prev) => prev.filter((item) => item.id !== id))
        }
        if (selectedInquiry?.data.id === id) {
          setSelectedInquiry(null)
        }
      }
    } catch (err) {
      console.error('Failed to delete inquiry:', err)
    }
  }

  // Filtered lists
  const filteredAgency = useMemo(() => {
    return agencyList.filter((item) => {
      const matchesSearch =
        item.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.agency_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.business_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.country?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.project_volume?.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [agencyList, searchQuery, statusFilter])

  const filteredContact = useMemo(() => {
    return contactList.filter((item) => {
      const matchesSearch =
        item.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.service?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.message?.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [contactList, searchQuery, statusFilter])

  // Unified list for "All"
  const allInquiries = useMemo(() => {
    const combined = [
      ...filteredAgency.map((item) => ({ ...item, _type: 'agency' as const })),
      ...filteredContact.map((item) => ({ ...item, _type: 'contact' as const })),
    ]
    return combined.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  }, [filteredAgency, filteredContact])

  // Export CSV
  const handleExportCSV = () => {
    const rows = [
      ['Type', 'Name / Agency', 'Email', 'Phone / Website', 'Service / Scope', 'Country / Details', 'Status', 'Date'],
    ]
    agencyList.forEach((a) => {
      rows.push([
        'Agency Partner',
        `"${a.agency_name} (${a.full_name})"`,
        a.business_email,
        a.company_website || '',
        `"${(a.services || []).join(', ')}"`,
        `"${a.country} - ${a.project_volume}"`,
        a.status,
        new Date(a.created_at).toLocaleDateString(),
      ])
    })
    contactList.forEach((c) => {
      rows.push([
        'Direct Client',
        `"${c.name}"`,
        c.email,
        c.phone || '',
        `"${c.service}"`,
        `"${c.message.replace(/"/g, '""')}"`,
        c.status,
        new Date(c.created_at).toLocaleDateString(),
      ])
    })

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((e) => e.join(',')).join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `devfordevs-inquiries-${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(SQL_SCHEMA)
    setCopiedSql(true)
    setTimeout(() => setCopiedSql(false), 2000)
  }

  // Count stats
  const totalCount = agencyList.length + contactList.length
  const agencyCount = agencyList.length
  const contactCount = contactList.length
  const newCount =
    agencyList.filter((a) => a.status === 'new').length +
    contactList.filter((c) => c.status === 'new').length

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <span className="px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">New</span>
      case 'contacted':
        return <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">Contacted</span>
      case 'in_progress':
        return <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold">In Progress</span>
      case 'closed':
        return <span className="px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold">Closed</span>
      default:
        return <span className="px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-xs">{status}</span>
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            DevForDevs
          </Link>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary border border-secondary/30 font-semibold">
            Admin Panel
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            disabled={loading}
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Refresh Inquiries"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-semibold hover:opacity-90 flex items-center gap-1.5 transition-opacity cursor-pointer shadow-sm shadow-primary/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-slate-200 hidden sm:inline ml-2"
          >
            Back to Site →
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        
        {/* KPI Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
            <div className="flex items-center justify-between text-slate-400 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider">Total Submissions</span>
              <LayoutDashboard className="w-4 h-4 text-primary" />
            </div>
            <div className="text-3xl font-extrabold text-white">{totalCount}</div>
            <div className="text-[11px] text-slate-500 mt-1">Direct + Agency partners</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-purple-500/20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between text-purple-400 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider">Agency Leads</span>
              <Building2 className="w-4 h-4" />
            </div>
            <div className="text-3xl font-extrabold text-purple-300">{agencyCount}</div>
            <div className="text-[11px] text-purple-400/70 mt-1">High-value outsourcing</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-blue-500/20 shadow-sm">
            <div className="flex items-center justify-between text-blue-400 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider">Direct Clients</span>
              <Users className="w-4 h-4" />
            </div>
            <div className="text-3xl font-extrabold text-blue-300">{contactCount}</div>
            <div className="text-[11px] text-blue-400/70 mt-1">Website & app builds</div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-amber-500/20 shadow-sm">
            <div className="flex items-center justify-between text-amber-400 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider">Unresolved / New</span>
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="text-3xl font-extrabold text-amber-300">{newCount}</div>
            <div className="text-[11px] text-amber-400/70 mt-1">Awaiting review/reply</div>
          </div>
        </div>

        {/* Navigation Tabs & Search Controls */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-6">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Inquiries ({totalCount})
            </button>
            <button
              onClick={() => setActiveTab('agency')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'agency'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-purple-400 hover:text-purple-300'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Agency Partners ({agencyCount})</span>
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'contact'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-amber-400 hover:text-amber-300'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Course & Client Leads ({contactCount})</span>
            </button>
            <button
              onClick={() => setActiveTab('sql')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'sql'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-emerald-400 hover:text-emerald-300'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>SQL Queries / Schema</span>
            </button>
            <button
              onClick={() => setActiveTab('certificates')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'certificates'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-sky-400 hover:text-sky-300'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Internship Certificates</span>
            </button>
          </div>

          {/* Search and Filters */}
          {activeTab !== 'sql' && activeTab !== 'certificates' && (
            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, email, agency, service..."
                  className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-primary"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none focus:border-primary"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="in_progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          )}
        </div>

        {/* Internship Certificates (admin-authenticated) */}
        {activeTab === 'certificates' && <InternshipCertificatesManager />}

        {/* Tab 1: SQL Schema & Setup Guide */}
        {activeTab === 'sql' && (
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-emerald-400" />
                  <span>Supabase PostgreSQL Schema &amp; Setup Query</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Copy and run this SQL script in your Supabase SQL Editor to create both tables (`agency_inquiries` and `contact_inquiries`) with RLS policies and performance indexes.
                </p>
              </div>
              <button
                onClick={copySqlToClipboard}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 transition-colors cursor-pointer"
              >
                {copiedSql ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedSql ? 'Copied to Clipboard!' : 'Copy SQL Schema'}</span>
              </button>
            </div>

            <div className="relative">
              <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto max-h-[500px]">
                {SQL_SCHEMA}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 2: Agency Inquiries List */}
        {activeTab === 'agency' && (
          <div className="space-y-4">
            {filteredAgency.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
                <Building2 className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                <p className="text-base font-semibold">No agency inquiries found</p>
                <p className="text-xs text-slate-500 mt-1">Inquiries submitted on `/agency-partner` will appear here.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredAgency.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 transition-all shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-2.5 py-0.5 rounded-md bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-bold">
                          🤝 Agency Partner
                        </span>
                        <h4 className="text-base font-bold text-white">{item.agency_name}</h4>
                        <span className="text-xs text-slate-400 font-medium">({item.full_name})</span>
                        {getStatusBadge(item.status)}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-primary" />
                          <a href={`mailto:${item.business_email}`} className="hover:underline text-slate-300">
                            {item.business_email}
                          </a>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{item.country}</span>
                        </span>
                        {item.company_website && (
                          <span className="flex items-center gap-1.5">
                            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                            <a
                              href={item.company_website.startsWith('http') ? item.company_website : `https://${item.company_website}`}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:underline text-blue-400"
                            >
                              Website
                            </a>
                          </span>
                        )}
                        <span className="text-slate-500">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                      </div>

                      {/* Services Pills */}
                      {item.services && item.services.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.services.map((svc) => (
                            <span
                              key={svc}
                              className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[11px] text-slate-300"
                            >
                              {svc}
                            </span>
                          ))}
                          <span className="px-2 py-0.5 rounded-md bg-purple-950/60 border border-purple-800 text-[11px] text-purple-300 font-semibold">
                            Vol: {item.project_volume}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-800">
                      <select
                        value={item.status}
                        onChange={(e) => handleUpdateStatus('agency', item.id, e.target.value)}
                        disabled={updatingId === item.id}
                        className="px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                      </select>

                      <button
                        onClick={() => setSelectedInquiry({ type: 'agency', data: item })}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="View Full Scope"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Details</span>
                      </button>

                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(`Hi ${item.full_name} from ${item.agency_name}, this is DevForDevs regarding your offshore development inquiry.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors"
                        title="WhatsApp Chat"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => handleDelete('agency', item.id)}
                        className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Contact Inquiries List */}
        {activeTab === 'contact' && (
          <div className="space-y-4">
            {filteredContact.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
                <Users className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                <p className="text-base font-semibold">No direct client inquiries found</p>
                <p className="text-xs text-slate-500 mt-1">Inquiries submitted on `/contact` will appear here.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredContact.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 transition-all shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {item.service?.toLowerCase().includes('course') ? (
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-1">
                            🎓 Course Admission
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-bold">
                            Client Lead
                          </span>
                        )}
                        <h4 className="text-base font-bold text-white">{item.name}</h4>
                        <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-xs text-amber-400 font-semibold">
                          {item.service}
                        </span>
                        {getStatusBadge(item.status)}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-primary" />
                          <a href={`mailto:${item.email}`} className="hover:underline text-slate-300">
                            {item.email}
                          </a>
                        </span>
                        {item.phone && (
                          <span className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-emerald-400" />
                            <a href={`tel:${item.phone}`} className="hover:underline text-slate-300">
                              {item.phone}
                            </a>
                          </span>
                        )}
                        <span className="text-slate-500">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 line-clamp-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                        &ldquo;{item.message}&rdquo;
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-800">
                      <select
                        value={item.status}
                        onChange={(e) => handleUpdateStatus('contact', item.id, e.target.value)}
                        disabled={updatingId === item.id}
                        className="px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                      </select>

                      <button
                        onClick={() => setSelectedInquiry({ type: 'contact', data: item })}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="View Full Scope"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Details</span>
                      </button>

                      {item.phone && (
                        <a
                          href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${item.name}, thank you for contacting DevForDevs regarding your project.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-xl bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors"
                          title="WhatsApp Chat"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <button
                        onClick={() => handleDelete('contact', item.id)}
                        className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: All Combined Inquiries */}
        {activeTab === 'all' && (
          <div className="space-y-4">
            {allInquiries.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-400">
                <LayoutDashboard className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                <p className="text-base font-semibold">No inquiries received yet</p>
                <p className="text-xs text-slate-500 mt-1">Form submissions will be listed here in real-time.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {allInquiries.map((item: any) => {
                  const isAgency = item._type === 'agency'
                  return (
                    <div
                      key={item.id}
                      className={`p-5 rounded-2xl bg-slate-900 border transition-all shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                        isAgency
                          ? 'border-slate-800 hover:border-purple-500/40'
                          : 'border-slate-800 hover:border-blue-500/40'
                      }`}
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {isAgency ? (
                            <span className="px-2.5 py-0.5 rounded-md bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-bold">
                              🤝 Agency Partner
                            </span>
                          ) : item.service?.toLowerCase().includes('course') ? (
                            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center gap-1">
                              🎓 Course Admission
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-bold">
                              Direct Client Lead
                            </span>
                          )}

                          <h4 className="text-base font-bold text-white">
                            {isAgency ? item.agency_name : item.name}
                          </h4>

                          {isAgency ? (
                            <span className="text-xs text-slate-400 font-medium">({item.full_name})</span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-xs text-amber-400 font-semibold">
                              {item.service}
                            </span>
                          )}

                          {getStatusBadge(item.status)}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                          <span className="flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-primary" />
                            <a
                              href={`mailto:${isAgency ? item.business_email : item.email}`}
                              className="hover:underline text-slate-300"
                            >
                              {isAgency ? item.business_email : item.email}
                            </a>
                          </span>

                          {isAgency ? (
                            <span className="flex items-center gap-1.5">
                              <Globe className="w-3.5 h-3.5 text-emerald-400" />
                              <span>{item.country}</span>
                            </span>
                          ) : (
                            item.phone && (
                              <span className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                                <a href={`tel:${item.phone}`} className="hover:underline text-slate-300">
                                  {item.phone}
                                </a>
                              </span>
                            )
                          )}

                          <span className="text-slate-500">
                            {new Date(item.created_at).toLocaleString()}
                          </span>
                        </div>

                        {/* Brief summary */}
                        {isAgency ? (
                          item.services && item.services.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.services.map((svc: string) => (
                                <span
                                  key={svc}
                                  className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-[11px] text-slate-300"
                                >
                                  {svc}
                                </span>
                              ))}
                              <span className="px-2 py-0.5 rounded-md bg-purple-950/60 border border-purple-800 text-[11px] text-purple-300 font-semibold">
                                {item.project_volume}
                              </span>
                            </div>
                          )
                        ) : (
                          <p className="text-xs text-slate-300 line-clamp-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                            &ldquo;{item.message}&rdquo;
                          </p>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-800">
                        <select
                          value={item.status}
                          onChange={(e) => handleUpdateStatus(item._type, item.id, e.target.value)}
                          disabled={updatingId === item.id}
                          className="px-2.5 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="in_progress">In Progress</option>
                          <option value="closed">Closed</option>
                        </select>

                        <button
                          onClick={() => setSelectedInquiry({ type: item._type, data: item })}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Details</span>
                        </button>

                        <button
                          onClick={() => handleDelete(item._type, item.id)}
                          className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modal: Full Scope & Detail View */}
      <AnimatePresence>
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedInquiry(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      selectedInquiry.type === 'agency'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                        : selectedInquiry.data.service?.toLowerCase().includes('course')
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}
                  >
                    {selectedInquiry.type === 'agency'
                      ? '🤝 White-Label Agency Partner'
                      : selectedInquiry.data.service?.toLowerCase().includes('course')
                      ? '🎓 Course Student Admission'
                      : 'Direct Client Lead'}
                  </span>
                  {getStatusBadge(selectedInquiry.data.status)}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {selectedInquiry.type === 'agency'
                    ? selectedInquiry.data.agency_name
                    : selectedInquiry.data.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Submitted on {new Date(selectedInquiry.data.created_at).toLocaleString()}
                </p>
              </div>

              {/* Agency specific fields */}
              {selectedInquiry.type === 'agency' ? (
                <div className="space-y-4 text-xs">
                  <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div>
                      <span className="text-slate-500 block mb-1">Contact Person:</span>
                      <span className="text-white font-semibold">{selectedInquiry.data.full_name}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Business Email:</span>
                      <a
                        href={`mailto:${selectedInquiry.data.business_email}`}
                        className="text-primary font-semibold hover:underline"
                      >
                        {selectedInquiry.data.business_email}
                      </a>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Country / Region:</span>
                      <span className="text-white font-semibold">{selectedInquiry.data.country}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Expected Monthly Volume:</span>
                      <span className="text-purple-300 font-semibold">{selectedInquiry.data.project_volume}</span>
                    </div>
                    {selectedInquiry.data.company_website && (
                      <div className="sm:col-span-2">
                        <span className="text-slate-500 block mb-1">Agency Website:</span>
                        <a
                          href={
                            selectedInquiry.data.company_website.startsWith('http')
                              ? selectedInquiry.data.company_website
                              : `https://${selectedInquiry.data.company_website}`
                          }
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-400 font-semibold hover:underline flex items-center gap-1"
                        >
                          {selectedInquiry.data.company_website}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                    <div>
                      <span className="text-slate-500 block mb-1">Preferred Channel:</span>
                      <span className="text-slate-300 font-medium">
                        {selectedInquiry.data.preferred_contact_method || 'Email'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 font-semibold block mb-2">Services to Outsource:</span>
                    <div className="flex flex-wrap gap-2">
                      {(selectedInquiry.data.services || []).map((s: string) => (
                        <span
                          key={s}
                          className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-white font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedInquiry.data.project_details && (
                    <div>
                      <span className="text-slate-400 font-semibold block mb-2">Scope &amp; Technical Notes:</span>
                      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed whitespace-pre-wrap">
                        {selectedInquiry.data.project_details}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Contact Inquiry specific fields */
                <div className="space-y-4 text-xs">
                  <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <div>
                      <span className="text-slate-500 block mb-1">Client Name:</span>
                      <span className="text-white font-semibold">{selectedInquiry.data.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Email:</span>
                      <a href={`mailto:${selectedInquiry.data.email}`} className="text-primary font-semibold hover:underline">
                        {selectedInquiry.data.email}
                      </a>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Phone:</span>
                      <span className="text-white font-semibold">{selectedInquiry.data.phone || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-1">Service:</span>
                      <span className="text-primary font-semibold">{selectedInquiry.data.service}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-400 font-semibold block mb-2">Message:</span>
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed whitespace-pre-wrap">
                      {selectedInquiry.data.message}
                    </div>
                  </div>
                </div>
              )}

              {/* Modal footer with quick action buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Change Status:</span>
                  <select
                    value={selectedInquiry.data.status}
                    onChange={(e) =>
                      handleUpdateStatus(selectedInquiry.type, selectedInquiry.data.id, e.target.value)
                    }
                    className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="in_progress">In Progress</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${
                      selectedInquiry.type === 'agency'
                        ? selectedInquiry.data.business_email
                        : selectedInquiry.data.email
                    }`}
                    className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Email</span>
                  </a>

                  <button
                    onClick={() => handleDelete(selectedInquiry.type, selectedInquiry.data.id)}
                    className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
