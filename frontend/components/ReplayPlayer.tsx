'use client'

export default function ReplayPlayer() {
  const startReplay = async () => {
    await fetch('http://localhost:8080/replay', {
      method: 'POST'
    })
  }

  return (
    <div className="border border-gray-700 p-4 rounded-xl">
      <h2 className="font-bold mb-2">Replay</h2>

      <button onClick={startReplay}>
        Replay Last 60 Seconds
      </button>
    </div>
  )
}