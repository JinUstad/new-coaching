import 'server-only'
import React from 'react'
import {
  Circle,
  Document,
  Ellipse,
  Font,
  Image,
  Line,
  Page,
  Path,
  Rect,
  StyleSheet,
  Svg,
  Text,
  View,
  renderToBuffer,
} from '@react-pdf/renderer'
import {
  CANONICAL_VERIFICATION_ORIGIN,
  InternshipCertificate,
  formatLongDate,
  formatMonthYear,
} from './shared'
import { generateVerificationQrDataUrl } from './qr'
import {
  JAKARTA_400,
  JAKARTA_400_ITALIC,
  JAKARTA_500,
  JAKARTA_600,
  JAKARTA_700,
  JAKARTA_800,
  SIGNATURE_SCRIPT,
} from './pdf-assets'

// Fonts are embedded as data URLs (see scripts/generate_certificate_assets.js).
Font.register({
  family: 'Jakarta',
  fonts: [
    { src: JAKARTA_400, fontWeight: 400 },
    { src: JAKARTA_400_ITALIC, fontWeight: 400, fontStyle: 'italic' },
    { src: JAKARTA_500, fontWeight: 500 },
    { src: JAKARTA_600, fontWeight: 600 },
    { src: JAKARTA_700, fontWeight: 700 },
    { src: JAKARTA_800, fontWeight: 800 },
  ],
})
Font.register({ family: 'Signature', src: SIGNATURE_SCRIPT })
// Never split names / words across lines.
Font.registerHyphenationCallback((word) => [word])

const BLUE = '#1D5BD8'
const BLUE_SOFT = '#BFD2F6'
const BLUE_WASH = '#EEF3FD'
const NAVY = '#0B1325'
const SLATE = '#475569'
const MUTED = '#64748B'
const RULE = '#CBD5E1'

// A4 landscape in points.
const W = 841.89
const H = 595.28
const PAD_X = 54

const s = StyleSheet.create({
  page: { backgroundColor: '#FFFFFF', fontFamily: 'Jakarta', fontWeight: 400, color: NAVY },
  layer: { position: 'absolute', top: 0, left: 0, width: W, height: H },

  // Header
  header: {
    position: 'absolute',
    top: 40,
    left: PAD_X,
    right: PAD_X,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { flexDirection: 'row', alignItems: 'center' },
  brandStack: { flexDirection: 'column' },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  brandWord: { fontFamily: 'Jakarta', fontWeight: 800, fontSize: 27, letterSpacing: -0.6 },
  brandDot: { width: 6.5, height: 6.5, borderRadius: 3.25, backgroundColor: '#F5B50B', marginLeft: 5, marginTop: 4 },
  brandSub: { fontFamily: 'Jakarta', fontWeight: 600, fontSize: 6.4, color: MUTED, letterSpacing: 2.4, marginTop: -1 },
  tagline: { flexDirection: 'row', alignItems: 'center' },
  tagWord: { fontFamily: 'Jakarta', fontWeight: 500, fontSize: 10, color: '#1E3A8A' },
  tagDot: { width: 3.4, height: 3.4, borderRadius: 1.7, backgroundColor: BLUE, marginHorizontal: 8 },
  headerRule: { position: 'absolute', top: 96, left: PAD_X, right: PAD_X, height: 0.8, backgroundColor: RULE },

  // Body
  body: { position: 'absolute', top: 110, left: PAD_X, right: PAD_X, alignItems: 'center' },
  titleTop: { fontFamily: 'Jakarta', fontWeight: 800, fontSize: 31, color: NAVY, letterSpacing: -0.5 },
  titleMain: { fontFamily: 'Jakarta', fontWeight: 800, fontSize: 42, color: BLUE, letterSpacing: -0.8, marginTop: -2 },
  certify: { fontFamily: 'Jakarta', fontWeight: 400, fontSize: 12.5, color: SLATE, marginTop: 8 },
  name: { fontFamily: 'Jakarta', fontWeight: 800, fontSize: 31, color: NAVY, marginTop: 4, letterSpacing: -0.3, textAlign: 'center' },
  nameRule: { width: 400, height: 1.1, backgroundColor: BLUE, marginTop: 5 },
  employee: { fontFamily: 'Jakarta', fontWeight: 600, fontSize: 8, color: MUTED, letterSpacing: 1.2, marginTop: 5, marginBottom: 1 },
  statement: {
    fontFamily: 'Jakarta',
    fontWeight: 400,
    fontSize: 13.5,
    lineHeight: 1.5,
    color: NAVY,
    textAlign: 'center',
    maxWidth: 600,
    marginTop: 8,
  },
  statementLine2: {
    fontFamily: 'Jakarta',
    fontWeight: 400,
    fontSize: 13.5,
    lineHeight: 1.5,
    color: NAVY,
    textAlign: 'center',
    maxWidth: 600,
  },
  strong: { fontFamily: 'Jakarta', fontWeight: 700 },
  strongBlue: { fontFamily: 'Jakarta', fontWeight: 700, color: BLUE },
  remarksBlock: { alignItems: 'center', marginTop: 8 },
  remarksLabel: { fontFamily: 'Jakarta', fontWeight: 700, fontSize: 6.8, color: BLUE, letterSpacing: 1.8, marginBottom: 3 },
  remarks: {
    fontFamily: 'Jakarta',
    fontWeight: 400,
    fontStyle: 'italic',
    fontSize: 10.5,
    lineHeight: 1.45,
    color: SLATE,
    textAlign: 'center',
    maxWidth: 580,
  },

  // Bottom row
  bottom: {
    position: 'absolute',
    left: PAD_X,
    right: PAD_X,
    bottom: 72,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  idCol: { width: 190 },
  idItem: { borderBottomWidth: 0.8, borderBottomColor: NAVY, paddingBottom: 4, marginTop: 9 },
  idLabel: { fontFamily: 'Jakarta', fontWeight: 400, fontSize: 9, color: SLATE, marginBottom: 2 },
  idValue: { fontFamily: 'Jakarta', fontWeight: 700, fontSize: 11, color: NAVY },
  signCol: { width: 210, alignItems: 'center' },
  signArea: { width: 200, height: 46, alignItems: 'center', justifyContent: 'flex-end' },
  signInk: {
    fontFamily: 'Signature',
    fontSize: 34,
    color: '#1B2F6E',
    transform: 'rotate(-4deg)',
    marginBottom: -6,
  },
  signFlourish: { position: 'absolute', left: 18, bottom: 0 },
  signRule: { width: 190, height: 0.8, backgroundColor: NAVY },
  signName: { fontFamily: 'Jakarta', fontWeight: 700, fontSize: 12, color: NAVY, marginTop: 5 },
  signRole: { fontFamily: 'Jakarta', fontWeight: 400, fontSize: 9, color: SLATE, marginTop: 2 },
  signOrg: { fontFamily: 'Jakarta', fontWeight: 400, fontSize: 9, color: SLATE, marginTop: 1 },
  qrCol: { width: 190, alignItems: 'flex-end' },
  qrInner: { alignItems: 'center', width: 150 },
  qr: { width: 92, height: 92 },
  qrCaption: { fontFamily: 'Jakarta', fontWeight: 600, fontSize: 7.6, color: NAVY, marginTop: 3, textAlign: 'center' },
  qrId: { fontFamily: 'Jakarta', fontWeight: 600, fontSize: 6.3, color: MUTED, marginTop: 2, textAlign: 'center', letterSpacing: 0.3 },

  // Footer
  footer: {
    position: 'absolute',
    left: PAD_X,
    right: PAD_X,
    bottom: 34,
    flexDirection: 'row',
    alignItems: 'center',
  },
  site: { fontFamily: 'Jakarta', fontWeight: 500, fontSize: 9.5, color: BLUE, marginLeft: 6 },
  footerRule: { flexGrow: 1, height: 0.6, backgroundColor: RULE, marginHorizontal: 16 },
  motto: { fontFamily: 'Jakarta', fontWeight: 400, fontStyle: 'italic', fontSize: 9.5, color: SLATE },

  watermark: {
    position: 'absolute',
    top: 255,
    left: 0,
    width: W,
    textAlign: 'center',
    fontFamily: 'Jakarta',
    fontWeight: 800,
    fontSize: 62,
    color: '#C62828',
    opacity: 0.13,
    transform: 'rotate(-16deg)',
    letterSpacing: 4,
  },
})

/**
 * The website's BrandLogo wordmark (components/brand-logo.tsx): heavy
 * "DevforDevs" in the amber → yellow → amber gradient with the gold dot.
 * Gradient stops are slightly deepened so the gold reads on white paper.
 */
function BrandWordmark() {
  return (
    <View style={s.brandStack}>
      <View style={s.brandRow}>
        <Text style={s.brandWord}>
          <Text style={{ color: '#E8940B' }}>Dev</Text>
          <Text style={{ color: '#E0AA0E' }}>for</Text>
          <Text style={{ color: '#D97706' }}>Devs</Text>
        </Text>
        <View style={s.brandDot} />
      </View>
      <Text style={s.brandSub}>TECH &amp; IT INSTITUTE</Text>
    </View>
  )
}

function Frame() {
  const r = 18
  const x0 = 16
  const y0 = 16
  const x1 = W - 16
  const y1 = H - 16
  return (
    <View style={s.layer} fixed>
      <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        {/* Faint brand code mark behind the content */}
        <Path d="M 630 235 L 565 300 L 630 365" stroke={BLUE_WASH} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Path d="M 715 182 L 670 418" stroke={BLUE_WASH} strokeWidth={32} strokeLinecap="round" fill="none" />
        <Path d="M 745 235 L 800 300 L 745 365" stroke={BLUE_WASH} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* Thin rounded frame */}
        <Rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={r} ry={r} stroke={BLUE_SOFT} strokeWidth={1.2} fill="none" />
        {/* Bold corner accents (top-left, bottom-right) */}
        <Path
          d={`M ${x0} ${y0 + 150} L ${x0} ${y0 + r} A ${r} ${r} 0 0 1 ${x0 + r} ${y0} L ${x0 + 230} ${y0}`}
          stroke={BLUE}
          strokeWidth={3.2}
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d={`M ${x1} ${y1 - 150} L ${x1} ${y1 - r} A ${r} ${r} 0 0 1 ${x1 - r} ${y1} L ${x1 - 230} ${y1}`}
          stroke={BLUE}
          strokeWidth={3.2}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
    </View>
  )
}

function GlobeIcon() {
  return (
    <Svg width={12} height={12} viewBox="0 0 24 24">
      <Circle cx={12} cy={12} r={10} stroke={BLUE} strokeWidth={1.8} fill="none" />
      <Ellipse cx={12} cy={12} rx={4.2} ry={10} stroke={BLUE} strokeWidth={1.6} fill="none" />
      <Line x1={2} y1={12} x2={22} y2={12} stroke={BLUE} strokeWidth={1.6} />
      <Path d="M 4 7 L 20 7 M 4 17 L 20 17" stroke={BLUE} strokeWidth={1.3} fill="none" />
    </Svg>
  )
}

/** "Internship Completion Certificate" → ["Internship Completion", "Certificate"]. */
function splitTitle(type: string): [string, string] {
  const m = /^(.*\S)\s+(Certificate)$/i.exec(type.trim())
  return m ? [m[1], m[2]] : [type.trim(), 'Certificate']
}

interface CertificateDocumentProps {
  certificate: InternshipCertificate
  qrDataUrl: string
}

export function CertificateDocument({ certificate: c, qrDataUrl }: CertificateDocumentProps) {
  const watermark = c.status === 'draft' ? 'DRAFT - NOT VALID' : c.status === 'revoked' ? 'REVOKED' : ''
  const remarks = c.manager_remarks?.trim() || ''
  const [titleTop, titleMain] = splitTitle(c.certificate_type)
  const site = CANONICAL_VERIFICATION_ORIGIN

  return (
    <Document
      title={`${c.certificate_type} – ${c.certificate_number}`}
      author={c.organization}
      creator={c.organization}
      producer={c.organization}
      subject={c.certificate_type}
    >
      <Page size="A4" orientation="landscape" style={s.page}>
        <Frame />

        {/* Header */}
        <View style={s.header}>
          <View style={s.brand}>
            <BrandWordmark />
          </View>
          <View style={s.tagline}>
            <Text style={s.tagWord}>Build</Text>
            <View style={s.tagDot} />
            <Text style={s.tagWord}>Learn</Text>
            <View style={s.tagDot} />
            <Text style={s.tagWord}>Grow</Text>
          </View>
        </View>
        <View style={s.headerRule} />

        {/* Body */}
        <View style={s.body}>
          <Text style={s.titleTop}>{titleTop}</Text>
          <Text style={s.titleMain}>{titleMain}</Text>
          <Text style={s.certify}>This is to certify that</Text>
          <Text style={s.name}>{c.candidate_name}</Text>
          <View style={s.nameRule} />
          <Text style={s.employee}>EMPLOYEE ID: {c.employee_id}</Text>
          <Text style={s.statement}>
            has successfully completed a <Text style={s.strong}>{c.duration_months}-month</Text> internship as a{' '}
            <Text style={s.strongBlue}>{c.internship_domain}</Text> at <Text style={s.strong}>{c.organization}</Text>,
          </Text>
          <Text style={s.statementLine2}>
            from <Text style={s.strong}>{formatMonthYear(c.internship_start_date)}</Text> to{' '}
            <Text style={s.strong}>{formatMonthYear(c.internship_end_date)}</Text>.
          </Text>
          {remarks ? (
            <View style={s.remarksBlock}>
              <Text style={s.remarksLabel}>MANAGER&apos;S REMARKS</Text>
              <Text style={s.remarks}>{`“${remarks}”`}</Text>
            </View>
          ) : null}
        </View>

        {/* Bottom row: IDs · signature · QR */}
        <View style={s.bottom}>
          <View style={s.idCol}>
            <View style={s.idItem}>
              <Text style={s.idLabel}>Certificate ID</Text>
              <Text style={s.idValue}>{c.certificate_number}</Text>
            </View>
            <View style={s.idItem}>
              <Text style={s.idLabel}>Issue Date</Text>
              <Text style={s.idValue}>{c.issue_date ? formatLongDate(c.issue_date) : 'Not yet issued'}</Text>
            </View>
          </View>

          <View style={s.signCol}>
            <View style={s.signArea}>
              <Svg style={s.signFlourish} width={170} height={16} viewBox="0 0 170 16">
                <Path
                  d="M 4 12 C 40 4, 90 2, 130 6 S 166 12, 150 4"
                  stroke="#1B2F6E"
                  strokeWidth={0.9}
                  strokeLinecap="round"
                  fill="none"
                  opacity={0.85}
                />
              </Svg>
              <Text style={s.signInk}>{c.manager_name}</Text>
            </View>
            <View style={s.signRule} />
            <Text style={s.signName}>{c.manager_name}</Text>
            <Text style={s.signRole}>{c.manager_designation}</Text>
            <Text style={s.signOrg}>{c.organization}</Text>
          </View>

          <View style={s.qrCol}>
            <View style={s.qrInner}>
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image style={s.qr} src={qrDataUrl} />
              <Text style={s.qrCaption}>Scan to Verify Certificate</Text>
              <Text style={s.qrId}>{c.verification_id}</Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={s.footer}>
          <GlobeIcon />
          <Text style={s.site}>{site}</Text>
          <View style={s.footerRule} />
          <Text style={s.motto}>Open Source. Open Minds.</Text>
        </View>

        {watermark ? <Text style={s.watermark}>{watermark}</Text> : null}
      </Page>
    </Document>
  )
}

export async function renderCertificatePdf(certificate: InternshipCertificate): Promise<Buffer> {
  const qrDataUrl = await generateVerificationQrDataUrl(certificate.verification_id)
  return renderToBuffer(<CertificateDocument certificate={certificate} qrDataUrl={qrDataUrl} />)
}
