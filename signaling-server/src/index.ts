import express from 'express'
import http from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: '*'
  }
})

app.use(cors())
app.use(express.json())

app.get('/metrics', (_, res) => {
  res.json({
    latency: Math.floor(Math.random() * 180)
  })
})

app.post('/control', (req, res) => {
  console.log('Robot command', req.body)

  res.json({
    success: true
  })
})

app.post('/replay', (_, res) => {
  res.json({
    started: true
  })
})

io.on('connection', socket => {
  console.log('connected', socket.id)

  socket.on('join-stream', payload => {
    console.log('join-stream', payload)
  })

  socket.on('answer', answer => {
    socket.broadcast.emit('answer', answer)
  })

  socket.on('candidate', candidate => {
    socket.broadcast.emit('candidate', candidate)
  })
})

server.listen(8080, () => {
  console.log('signaling server running on 8080')
})