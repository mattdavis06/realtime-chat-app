import { InferRealtimeEvents, Realtime } from '@upstash/realtime'
import z from 'zod/v4'
import { redis } from './redis'

const message = z.object({
  id: z.string(),
  roomId: z.string(),
  token: z.string().optional(),
  sender: z.string(),
  text: z.string(),
  timestamp: z.number(),
})

const schema = {
  chat: {
    message: message,
  },
  destroy: {
    isDestroyed: z.literal(true),
  },
}

export const realtime = new Realtime({ schema, redis })
export type RealtimeEvents = InferRealtimeEvents<typeof realtime>
export type Message = z.infer<typeof message>
