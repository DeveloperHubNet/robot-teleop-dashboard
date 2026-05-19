'use client'

import { useEffect, useRef } from 'react'
import { createPeerConnection } from '../services/webrtc'

const cameraIds = [
  'front-camera',
  'rear-camera',
  'left-arm-camera',
  'right-arm-camera'
]

export default function VideoGrid() {
  const refs = useRef<Record<string, HTMLVideoElement | null>>({})

  useEffect(() => {
    cameraIds.forEach(async cameraId => {
      const pc = await createPeerConnection(cameraId)

      pc.ontrack = event => {
        const stream = event.streams[0]

        const video = refs.current[cameraId]

        if (video) {
          video.srcObject = stream
        }
      }
    })
  }, [])

  return (
    <div className="grid grid-cols-2 gap-2">
      {cameraIds.map(id => (
        <video
          key={id}
          ref={el => {
            refs.current[id] = el
          }}
          autoPlay
          playsInline
          muted
          className="bg-gray-900 rounded-xl border border-gray-700"
        />
      ))}
    </div>
  )
}