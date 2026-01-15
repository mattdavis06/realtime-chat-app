import { useUsername } from '@/hooks/use-username'
import { client } from '@/lib/client'
import { useMutation } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useRef, useState } from 'react'

export default function RoomFooter() {
  const params = useParams()
  const roomId = params.roomId as string
  const { username } = useUsername()

  const inputRef = useRef<HTMLInputElement>(null)
  const [inputValue, setInputValue] = useState('')

  const { mutate: sendMessage, isPending } = useMutation({
    mutationFn: async ({ text }: { text: string }) => {
      await client.room.messages.post(
        {
          sender: username,
          text,
        },
        {
          query: {
            roomId,
          },
        },
      )
      setInputValue('')
    },
  })

  return (
    <div className='border-t border-zinc-800 bg-zinc-900/30 p-4'>
      <div className='flex gap-4'>
        <div className='group relative flex-1'>
          <span className='absolute top-1/2 left-4 -translate-y-1/2 animate-pulse text-green-600'>
            {'>'}
          </span>
          <input
            autoFocus
            ref={inputRef}
            type='text'
            value={inputValue}
            placeholder='Type message...'
            onKeyDown={(e) => {
              if (e.key === 'Enter' && inputValue.trim()) {
                sendMessage({ text: inputValue })
                inputRef.current?.focus()
              }
            }}
            onChange={(e) => setInputValue(e.target.value)}
            className='w-full border border-zinc-800 bg-black py-3 pr-4 pl-8 text-sm text-zinc-100 placeholder:text-zinc-700 focus:border-zinc-700 focus:outline-none'
          />
        </div>
        <button
          className='cursor-pointer bg-zinc-800 px-6 text-sm text-zinc-400 uppercase transition-all hover:text-zinc-200 disabled:cursor-not-allowed'
          disabled={!inputValue.trim() || isPending}
          onClick={() => {
            sendMessage({ text: inputValue })
            inputRef.current?.focus()
          }}
        >
          Send
        </button>
      </div>
    </div>
  )
}
