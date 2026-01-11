'use client'

import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Headers = () => {
    const pathname = usePathname();
  return (
    <header>
        <div className='main-container inner'>
            <Link href='/'>
                <Image src='/logo.svg' alt='cryptoScreener logo' width={132} height={40} />
            </Link>

            <nav>
                <Link href='/' className={cn('nav-link', {
                    'is-active': pathname === '/',
                    'is-home': true
                })}>Home</Link>

                <p>Search Modal</p>

                <Link href='/coins' className={cn('nav-link', {
                    'is-active': pathname === '/coins',
                })}>All Coins</Link>
            </nav>
        </div>
    </header>
  )
}

export default Headers