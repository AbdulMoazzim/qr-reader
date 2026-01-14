'use client'

import { useEffect, useRef } from 'react'
import { Html5Qrcode } from 'html5-qrcode'

interface QRScannerProps {
  onScan: (data: string) => void
}

export default function QRScanner({ onScan }: QRScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const isScanning = useRef(false)

  useEffect(() => {
    if (!isScanning.current) {
      startScanner()
    }

    return () => {
      stopScanner()
    }
  }, [])

  const startScanner = async () => {
    try {
      isScanning.current = true
      const scanner = new Html5Qrcode('qr-reader')
      scannerRef.current = scanner

      await scanner.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          onScan(decodedText)
          stopScanner()
        },
        (errorMessage) => {
          // Ignore scanning errors
        }
      )
    } catch (err) {
      console.error('Error starting scanner:', err)
      isScanning.current = false
    }
  }

  const stopScanner = async () => {
    if (scannerRef.current && isScanning.current) {
      try {
        await scannerRef.current.stop()
        scannerRef.current.clear()
        scannerRef.current = null
        isScanning.current = false
      } catch (err) {
        console.error('Error stopping scanner:', err)
      }
    }
  }

  return (
    <div className="space-y-4">
      <div id="qr-reader" className="rounded-lg overflow-hidden"></div>
      <p className="text-xs text-center text-gray-500">
        Position the QR code within the frame
      </p>
    </div>
  )
}
