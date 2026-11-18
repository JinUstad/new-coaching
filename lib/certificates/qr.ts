import 'server-only'
import QRCode from 'qrcode'
import { CANONICAL_VERIFICATION_ORIGIN, buildVerificationUrl } from './shared'

/**
 * High-resolution, print-safe QR code (PNG data URL) that encodes ONLY the
 * public verification URL — never any personal data.
 *  - Error correction "Q" (~25% recovery) tolerates print wear / smudges.
 *  - 4-module quiet zone (the ISO/IEC 18004 minimum) on a pure white field.
 *  - Pure black on white for maximum scanner contrast.
 */
export async function generateVerificationQrDataUrl(verificationId: string): Promise<string> {
  const url = buildVerificationUrl(verificationId)
  if (!url.startsWith(`${CANONICAL_VERIFICATION_ORIGIN}/`) || /localhost|127\.0\.0\.1/i.test(url)) {
    throw new Error('Refusing to encode a non-canonical verification URL')
  }
  return QRCode.toDataURL(url, {
    errorCorrectionLevel: 'Q',
    margin: 4,
    width: 1024,
    color: { dark: '#000000', light: '#FFFFFF' },
  })
}
