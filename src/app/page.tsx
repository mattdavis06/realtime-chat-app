'use client'

import { nanoid } from 'nanoid'
import { useEffect, useState } from 'react'

const ANIMALS = [
  'shark',
  'tiger',
  'elephant',
  'giraffe',
  'lion',
  'monkey',
  'panda',
  'rabbit',
  'snake',
  'turtle',
]
const STORAGE_KEY = 'chat_username'

const generateUsername = () => {
  const word = ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
  return `anonymous-${word}-${nanoid(5)}`
}

export default function Home() {
  const [username, setUsername] = useState('')

  useEffect(() => {
    const main = () => {
      const storedUsername = localStorage.getItem(STORAGE_KEY)

      if (storedUsername) {
        setUsername(storedUsername)
        return
      }

      const generatedUsername = generateUsername()
      localStorage.setItem(STORAGE_KEY, generatedUsername)
      setUsername(generatedUsername)
    }

    main()
  }, [])

  return (
    <main className='flex h-screen flex-col items-center justify-center p-4'>
      <div className='w-full max-w-md space-y-8'>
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
            <button className='mt-2 w-full cursor-pointer bg-zinc-100 p-3 text-sm font-bold text-black transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50'>
              Create Secure Room
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
