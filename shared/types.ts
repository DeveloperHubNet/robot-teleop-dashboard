export type RobotSession = {
  sessionId: string
  robotId: string
  operatorId: string
}

export type StreamMetrics = {
  latency: number
  jitter: number
  packetLoss: number
}