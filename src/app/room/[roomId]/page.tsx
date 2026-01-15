'use client'

import RoomBody from '@/app/components/room/RoomBody'
import RoomFooter from '@/app/components/room/RoomFooter'
import RoomHeader from '@/app/components/room/RoomHeader'

export default function Page() {
  return (
    <section className='flex h-screen max-h-screen flex-col overflow-hidden'>
      <RoomHeader />
      <RoomBody />
      <RoomFooter />
    </section>
  )
}
