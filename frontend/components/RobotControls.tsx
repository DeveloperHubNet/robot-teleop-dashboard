'use client'

export default function RobotControls() {
  const sendCommand = async (command: string) => {
    await fetch('http://localhost:8080/control', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ command })
    })
  }

  return (
    <div className="border border-gray-700 p-4 rounded-xl">
      <h2 className="font-bold mb-2">Robot Controls</h2>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => sendCommand('forward')}>
          Forward
        </button>

        <button onClick={() => sendCommand('left')}>
          Left
        </button>

        <button onClick={() => sendCommand('right')}>
          Right
        </button>

        <button onClick={() => sendCommand('stop')}>
          Stop
        </button>
      </div>
    </div>
  )
}