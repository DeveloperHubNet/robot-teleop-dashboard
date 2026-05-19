'use client'

import VideoGrid from '../components/VideoGrid'
import RobotControls from '../components/RobotControls'
import ReplayPlayer from '../components/ReplayPlayer'
import LatencyMonitor from '../components/LatencyMonitor'

export default function Home() {
  return (
    <main className="p-4 grid grid-cols-2 gap-4 min-h-screen bg-black text-white">
      <div>
        <h1 className="text-2xl font-bold mb-4">
          Robot Teleoperation Dashboard
        </h1>

        <VideoGrid />
      </div>

      <div className="space-y-4">
        <RobotControls />
        <ReplayPlayer />
        <LatencyMonitor />
      </div>
    </main>
  )
}