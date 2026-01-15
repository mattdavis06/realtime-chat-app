import { nanoid } from 'nanoid'
import { NextRequest, NextResponse } from 'next/server'
import { redis } from './lib/redis'

export const proxy = async (req: NextRequest) => {
  const pathname = req.nextUrl.pathname

  const roomMatch = pathname.match(/^\/room\/([^/]+)$/)

  if (!roomMatch) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  const roomId = roomMatch[1]

  const meta = await redis.hgetall<{
    connectedUsers: string[]
    createdAt: number
  }>(`meta:${roomId}`)

  if (!meta) {
    return NextResponse.redirect(new URL('/?error=room-not-found', req.url))
  }

  const existingUserToken = req.cookies.get('x-auth-token')?.value

  // User is allowed to access the room
  if (existingUserToken && meta.connectedUsers.includes(existingUserToken)) {
    return NextResponse.next()
  }

  // Room is full, redirect to the lobby, with error message in the url
  if (meta.connectedUsers.length >= 2) {
    return NextResponse.redirect(new URL('/?error=room-full', req.url))
  }

  const response = NextResponse.next()

  const token = nanoid()

  response.cookies.set('x-auth-token', token, {
    path: '/',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  })

  await redis.hset(`meta:${roomId}`, {
    connectedUsers: [...meta.connectedUsers, token],
  })

  return response
}

export const config = {
  matcher: '/room/:path*',
}
