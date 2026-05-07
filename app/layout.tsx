import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Anomaly Detector — Detect Unusual API Key Usage',
  description: 'Monitor API key usage patterns and get real-time alerts on anomalies like geographic inconsistencies or usage spikes. Built for engineering teams at SaaS companies.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cb8aa642-06df-4c4e-be1a-486f69495e9c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
