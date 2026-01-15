import { useUsername } from '@/hooks/use-username'
import { client } from '@/lib/client'
import { useRealtime } from '@/lib/realtime-client'
import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useParams, useRouter } from 'next/navigation'

export default function RoomBody() {
  const router = useRouter()
  const params = useParams()
  const roomId = params.roomId as string
  const { username } = useUsername()

  const { data: messages, refetch } = useQuery({
    queryKey: ['messages', roomId],
    queryFn: async () => {
      const res = await client.room.messages.get({
        query: {
          roomId,
        },
      })
      return res.data
    },
  })

  useRealtime({
    channels: [roomId],
    events: ['chat.message', 'destroy.isDestroyed'],
    onData: ({ event }) => {
      if (event === 'chat.message') {
        refetch()
      }

      if (event === 'destroy.isDestroyed') {
        router.push('/?destroyed=true')
      }
    },
  })

  return (
    <div className='flex-1 space-y-4 overflow-y-auto p-4'>
      {messages?.messages?.length === 0 && (
        <div className='flex h-full flex-col items-center justify-center'>
          <p className='font-mono text-sm text-zinc-600'>
            No messages yet, start the conversation!
          </p>
        </div>
      )}
      {messages?.messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex flex-col ${msg.sender === username ? 'items-end' : 'items-start'}`}
        >
          <div className='group max-w-[80%]'>
            <div className='mb-1 flex items-baseline gap-3'>
              <span
                className={`text-sm font-bold uppercase ${msg.sender === username ? 'text-green-500' : 'text-zinc-600'}`}
              >
                {msg.sender === username ? 'You' : msg.sender}
              </span>
              <span className='text-[10px] text-zinc-600'>
                {format(msg.timestamp, 'HH:mm')}
              </span>
            </div>
            <p className='text-sm leading-relaxed break-all text-zinc-300'>
              {msg.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
