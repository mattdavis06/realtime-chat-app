import { client } from '@/lib/client'
import { useMutation, useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useParams, useRouter } from 'next/navigation'
import { startTransition, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export default function RoomHeader() {
  const router = useRouter()
  const params = useParams()
  const roomId = params.roomId as string
  const [isCopied, setIsCopied] = useState('COPY')
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null)

  const { data: ttlData } = useQuery({
    queryKey: ['ttl', roomId],
    queryFn: async () => {
      const res = await client.room.ttl.get({
        query: {
          roomId,
        },
      })
      return res.data
    },
  })

  useEffect(() => {
    if (ttlData?.ttl !== undefined) {
      startTransition(() => {
        setTimeRemaining(ttlData.ttl)
      })
    }
  }, [ttlData])

  useEffect(() => {
    if (timeRemaining !== null && timeRemaining < 0) return

    if (timeRemaining === 0) {
      router.push('/?destroyed=true')
      return
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [timeRemaining, router])

  const { mutate: destroyRoom, isPending: isDestroying } = useMutation({
    mutationFn: async () => {
      await client.room.delete(null, {
        query: {
          roomId,
        },
      })
    },
    onSuccess: () => {
      toast.success('Room destroyed!')
    },
    onError: (error) => {
      console.error('Error destroying room:', error)
      toast.error('Failed to destroy room. Please try again.')
    },
  })

  const handleCopyLink = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url)

    setIsCopied('COPIED!')

    setTimeout(() => {
      setIsCopied('COPY')
    }, 1000)
  }

  return (
    <header className='flex flex-col items-center justify-between border-b border-zinc-800 bg-zinc-900/30 p-4 sm:flex-row'>
      <div className='flex items-start gap-4'>
        <div className='flex flex-col gap-2'>
          <div className='flex items-center justify-between gap-2'>
            <span className='text-xs text-zinc-500 uppercase'>Room Id</span>
            <button
              className='cursor-pointer rounded bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-zinc-200'
              onClick={handleCopyLink}
            >
              {isCopied}
            </button>
          </div>
          <div className='flex items-center gap-2'>
            <span className='font-bold text-green-600'>{roomId}</span>
          </div>
        </div>
        <div className='h-14 w-px bg-zinc-800' />
        <div className='flex flex-col'>
          <span className='text-xs text-zinc-500 uppercase'>Self-Destruct</span>
          <span
            className={`flex items-center gap-2 text-sm font-bold ${timeRemaining !== null && timeRemaining < 60 ? 'text-red-600' : 'text-amber-600'}`}
          >
            {timeRemaining !== null
              ? `${format(timeRemaining * 1000, 'mm:ss')}`
              : '--:--'}
          </span>
        </div>
      </div>
      <button
        className='group mt-2 flex w-full max-w-4/5 cursor-pointer items-center justify-center gap-2 rounded bg-zinc-800 px-3 py-1.5 text-xs text-zinc-400 transition-all hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:mt-0 sm:w-auto sm:self-auto'
        onClick={() => destroyRoom()}
        disabled={isDestroying}
      >
        <span className='group-hover:animate-pulse'>💣</span>
        {isDestroying ? 'Destroying Room...' : 'Destroy Room'}
      </button>
    </header>
  )
}
