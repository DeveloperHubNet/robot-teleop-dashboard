export type ReplaySegment = {
  timestamp: number
  data: Buffer
}

export class CircularBuffer {
  private segments: ReplaySegment[] = []
  private maxDuration = 60000

  add(segment: ReplaySegment) {
    this.segments.push(segment)

    const cutoff = Date.now() - this.maxDuration

    while (
      this.segments.length > 0 &&
      this.segments[0].timestamp < cutoff
    ) {
      this.segments.shift()
    }
  }

  getReplayWindow(start: number, end: number) {
    return this.segments.filter(
      segment =>
        segment.timestamp >= start &&
        segment.timestamp <= end
    )
  }
}