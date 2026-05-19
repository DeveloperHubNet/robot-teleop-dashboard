'use client'

import { useEffect, useState } from 'react'

export default function LatencyMonitor() {
  const [latency, setLatency] = useState(0)

  useEffect(() => {
    const interval = setInterval(async () => {
      const response = await fetch('http://localhost:8080/metrics')
      const data = await response.json()

      setLatency(data.latency)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="border border-gray-700 p-4 rounded-xl">
      <h2 className="font-bold mb-2">Latency</h2>

      <p>{latency} ms</p>
    </div>
  )
}