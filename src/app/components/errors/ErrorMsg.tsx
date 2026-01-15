import { useRouter } from 'next/navigation'

interface ErrorMsgProps {
  title: string
  description: string
}

export default function ErrorMsg({ title, description }: ErrorMsgProps) {
  const router = useRouter()

  return (
    <div className='space-y-4 border border-red-900 bg-red-950/50 p-4 text-center'>
      <div>
        <p className='text-sm font-bold text-red-500 uppercase'>{title}</p>
        <p className='mt-1 text-xs text-zinc-500'>{description}</p>
      </div>
      <button
        className='w-full cursor-pointer bg-zinc-100 p-3 text-sm font-bold text-black transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50'
        onClick={() => router.push('/')}
      >
        Return to Lobby
      </button>
    </div>
  )
}
