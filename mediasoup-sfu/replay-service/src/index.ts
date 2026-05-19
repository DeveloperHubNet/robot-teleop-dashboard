import express from 'express'
import { CircularBuffer } from './circular-buffer'

const app = express()
const buffer = new CircularBuffer()

setInterval(() => {
  buffer.add({
    timestamp: Date.now(),
    data: Buffer.from('video-segment')
  })
}, 1000)

app.get('/replay', (_, res) => {
  const replay = buffer.getReplayWindow(
    Date.now() - 60000,
    Date.now()
  )

  res.json({
    segments: replay.length
  })
})

app.listen(8090, () => {
  console.log('Replay service running')
})