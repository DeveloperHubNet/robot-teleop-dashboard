import io from 'socket.io-client'

const socket = io('http://localhost:8080')

export async function createPeerConnection(cameraId: string) {
  const pc = new RTCPeerConnection({
    iceServers: [
      {
        urls: 'stun:stun.l.google.com:19302'
      }
    ]
  })

  socket.emit('join-stream', {
    cameraId
  })

  socket.on('offer', async (offer: RTCSessionDescriptionInit) => {
    await pc.setRemoteDescription(offer)

    const answer = await pc.createAnswer()

    await pc.setLocalDescription(answer)

    socket.emit('answer', answer)
  })

  pc.onicecandidate = event => {
    if (event.candidate) {
      socket.emit('candidate', event.candidate)
    }
  }

  return pc
}