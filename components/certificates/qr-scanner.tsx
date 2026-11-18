'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Camera, ImageUp, Loader2, ScanLine, X } from 'lucide-react'
import jsQR from 'jsqr'
import { VERIFICATION_PATH, extractVerificationId } from '@/lib/certificates/shared'

type Status =
  | { kind: 'idle' }
  | { kind: 'starting' }
  | { kind: 'scanning' }
  | { kind: 'decoding' }
  | { kind: 'found'; id: string }
  | { kind: 'error'; message: string }

/** Decode a QR code from image pixels (tries inverted codes as well). */
function decode(image: ImageData): string | null {
  const result = jsQR(image.data, image.width, image.height, { inversionAttempts: 'attemptBoth' })
  return result?.data ?? null
}

export function CertificateQrScanner() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const frameRef = useRef<number | null>(null)
  const lastScanRef = useRef(0)
  const fileRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const getCanvas = () => {
    if (!canvasRef.current) canvasRef.current = document.createElement('canvas')
    return canvasRef.current
  }

  const stopCamera = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])

  useEffect(() => stopCamera, [stopCamera])

  const handleResult = useCallback(
    (text: string): boolean => {
      const id = extractVerificationId(text, [window.location.host])
      if (!id) {
        setStatus({
          kind: 'error',
          message: 'This QR code is not a DevforDevs certificate. Scan the QR code printed on the certificate.',
        })
        return false
      }
      stopCamera()
      setStatus({ kind: 'found', id })
      router.push(`${VERIFICATION_PATH}/${id}`)
      return true
    },
    [router, stopCamera]
  )

  const tick = useCallback(() => {
    const video = videoRef.current
    if (!video || !streamRef.current) return
    const now = performance.now()
    if (video.readyState >= 2 && now - lastScanRef.current > 160) {
      lastScanRef.current = now
      const canvas = getCanvas()
      // Downscale large frames: faster decoding, same accuracy for QR codes.
      const scale = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight))
      canvas.width = Math.round(video.videoWidth * scale)
      canvas.height = Math.round(video.videoHeight * scale)
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (ctx && canvas.width && canvas.height) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
        const text = decode(ctx.getImageData(0, 0, canvas.width, canvas.height))
        if (text && handleResult(text)) return
      }
    }
    frameRef.current = requestAnimationFrame(tick)
  }, [handleResult])

  const startCamera = async () => {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setStatus({
        kind: 'error',
        message: 'Camera scanning needs a secure (https) connection. Use “Upload QR photo” instead.',
      })
      return
    }
    setStatus({ kind: 'starting' })
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      streamRef.current = stream
      const video = videoRef.current
      if (!video) return
      video.srcObject = stream
      video.setAttribute('playsinline', 'true') // iOS: keep the preview inline
      await video.play()
      setStatus({ kind: 'scanning' })
      frameRef.current = requestAnimationFrame(tick)
    } catch (err) {
      stopCamera()
      const name = (err as DOMException)?.name
      setStatus({
        kind: 'error',
        message:
          name === 'NotAllowedError'
            ? 'Camera permission was denied. Allow camera access in your browser settings, or use “Upload QR photo”.'
            : name === 'NotFoundError' || name === 'OverconstrainedError'
              ? 'No camera was found on this device. Use “Upload QR photo” instead.'
              : 'Could not start the camera. Use “Upload QR photo” instead.',
      })
    }
  }

  const scanFile = async (file: File) => {
    stopCamera()
    setStatus({ kind: 'decoding' })
    try {
      const bitmap = await createImageBitmap(file)
      const canvas = getCanvas()
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) throw new Error('no canvas')
      // Try a few sizes: big photos decode better when downscaled.
      for (const target of [1000, 1600, 700, Math.max(bitmap.width, bitmap.height)]) {
        const scale = Math.min(1, target / Math.max(bitmap.width, bitmap.height))
        canvas.width = Math.max(1, Math.round(bitmap.width * scale))
        canvas.height = Math.max(1, Math.round(bitmap.height * scale))
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        const text = decode(ctx.getImageData(0, 0, canvas.width, canvas.height))
        if (text) {
          bitmap.close()
          handleResult(text)
          return
        }
      }
      bitmap.close()
      setStatus({ kind: 'error', message: 'No QR code was found in that image. Try a clearer, closer photo.' })
    } catch {
      setStatus({ kind: 'error', message: 'That file could not be read as an image.' })
    }
  }

  const cameraOpen = status.kind === 'starting' || status.kind === 'scanning'

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={cameraOpen ? () => { stopCamera(); setStatus({ kind: 'idle' }) } : startCamera}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0e1a2b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1b2a40] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b0862f] focus-visible:ring-offset-2"
        >
          {cameraOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Camera className="w-4 h-4" aria-hidden="true" />}
          {cameraOpen ? 'Stop camera' : 'Scan QR Code'}
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b0862f] focus-visible:ring-offset-2"
        >
          <ImageUp className="w-4 h-4" aria-hidden="true" />
          Upload QR photo
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            e.target.value = ''
            if (file) scanFile(file)
          }}
        />
      </div>

      {/* Camera viewfinder */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-slate-900 aspect-square sm:aspect-video ${cameraOpen ? '' : 'hidden'}`}
      >
        <video ref={videoRef} muted playsInline className="absolute inset-0 w-full h-full object-cover" aria-label="Camera preview" />
        <div className="absolute inset-0 grid place-items-center pointer-events-none" aria-hidden="true">
          <div className="relative w-3/5 max-w-[260px] aspect-square">
            <span className="absolute left-0 top-0 w-8 h-8 border-l-4 border-t-4 border-white rounded-tl-lg" />
            <span className="absolute right-0 top-0 w-8 h-8 border-r-4 border-t-4 border-white rounded-tr-lg" />
            <span className="absolute left-0 bottom-0 w-8 h-8 border-l-4 border-b-4 border-white rounded-bl-lg" />
            <span className="absolute right-0 bottom-0 w-8 h-8 border-r-4 border-b-4 border-white rounded-br-lg" />
            <ScanLine className="absolute inset-0 m-auto w-10 h-10 text-white/70 animate-pulse" />
          </div>
        </div>
        {status.kind === 'starting' && (
          <div className="absolute inset-0 grid place-items-center bg-slate-900/70 text-white text-sm">
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Starting camera…
            </span>
          </div>
        )}
      </div>

      <p aria-live="polite" className="text-sm min-h-5">
        {status.kind === 'decoding' && (
          <span className="inline-flex items-center gap-2 text-slate-600">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Reading QR code from image…
          </span>
        )}
        {status.kind === 'scanning' && <span className="text-slate-600">Point the camera at the QR code on the certificate.</span>}
        {status.kind === 'found' && (
          <span className="inline-flex items-center gap-2 text-emerald-700 font-medium">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> QR code found — opening verification record…
          </span>
        )}
        {status.kind === 'error' && <span role="alert" className="text-red-700">{status.message}</span>}
      </p>
    </div>
  )
}
