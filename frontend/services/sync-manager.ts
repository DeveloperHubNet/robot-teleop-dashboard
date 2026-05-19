export type SyncFrame = {
  pts: number
  streamId: string
  frame: VideoFrame
}

export class SyncManager {
  private frameBuffers = new Map<string, SyncFrame[]>()

  addFrame(frame: SyncFrame) {
    if (!this.frameBuffers.has(frame.streamId)) {
      this.frameBuffers.set(frame.streamId, [])
    }

    this.frameBuffers.get(frame.streamId)?.push(frame)
  }

  getSyncedFrames(targetPts: number) {
    return [...this.frameBuffers.values()].map(frames => {
      return frames.find(f => Math.abs(f.pts - targetPts) <= 33)
    })
  }
}