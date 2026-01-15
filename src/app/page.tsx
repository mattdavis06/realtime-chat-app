'use client'

import { useUsername } from '@/hooks/use-username'
import { client } from '@/lib/client'
import { useMutation } from '@tanstack/react-query'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import toast from 'react-hot-toast'
import ErrorMsg from './components/errors/ErrorMsg'

function Lobby() {
  const { username } = useUsername()
  const router = useRouter()

  const searchParams = useSearchParams()
  const wasDestroyed = searchParams.get('destroyed') === 'true'
  const urlError = searchParams.get('error')

  const { mutate: createRoom, isPending } = useMutation({
    mutationFn: async () => {
      const res = await client.room.create.post()

      if (res.status === 200 && res.data?.roomId) {
        toast.success('Room created successfully!')
        router.push(`/room/${res.data.roomId}`)
        return
      }

      throw new Error('Failed to create room')
    },
    onError: (error) => {
      console.error('Error creating room:', error)
      toast.error('Failed to create room. Please try again.')
    },
  })

  return (
    <main className='flex h-screen flex-col items-center justify-center p-4'>
      <section className='w-full max-w-md space-y-8'>
        {wasDestroyed && (
          <ErrorMsg
            title='ROOM DESTROYED!'
            description='All messages have been deleted.'
          />
        )}
        {urlError === 'room-not-found' && (
          <ErrorMsg
            title='ROOM NOT FOUND!'
            description='This room may have expired or never existed.'
          />
        )}
        {urlError === 'room-full' && (
          <ErrorMsg
            title='ROOM IS FULL!'
            description='This room is at its maximum capacity.'
          />
        )}
        {!wasDestroyed && !urlError && (
          <>
            <div className='space-y-2 text-center'>
              <h1 className='text-2xl font-bold tracking-tight text-green-600'>
                {'>'}private_chat
              </h1>
              <p className='text-sm text-zinc-500'>
                A private self-destructing chat room
              </p>
            </div>
            <div className='border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm'>
              <div className='space-y-5'>
                <div className='space-y-2'>
                  <label className='flex items-center text-zinc-500'>
                    Your Identity
                  </label>
                  <div className='flex items-center gap-3'>
                    <div className='flex-1 border border-zinc-800 bg-zinc-950 p-3 font-mono text-sm text-zinc-400'>
                      {username}
                    </div>
                  </div>
                </div>
                <button
                  className='mt-2 w-full cursor-pointer bg-zinc-100 p-3 text-sm font-bold text-black transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50'
                  onClick={() => createRoom()}
                  disabled={isPending}
                >
                  {isPending ? 'Creating...' : 'Create Secure Room'}
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

export default function Page() {
  return (
    <Suspense>
      <Lobby />
    </Suspense>
  )
}
