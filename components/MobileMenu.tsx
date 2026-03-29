'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { mobileNavLinks } from '@/lib/navigation'
import { socialLinks } from '@/lib/data'

type MobileMenuProps = {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="メニュー"
      className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
    >
      <button
        onClick={onClose}
        className="absolute right-[30px] top-[40px] mobile:right-[20px] mobile:top-[20px] w-[50px] h-[50px] flex items-center justify-center"
        aria-label="メニューを閉じる"
      >
        <span className="block relative w-[40px] h-[40px]">
          <span className="absolute top-1/2 left-0 w-full h-[1px] bg-black rotate-45" />
          <span className="absolute top-1/2 left-0 w-full h-[1px] bg-black -rotate-45" />
        </span>
      </button>

      <nav className="flex flex-col items-center gap-8">
        {mobileNavLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className="font-serif text-[20px] text-text tracking-[0.1em] hover:opacity-60 transition-opacity"
          >
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-12 flex gap-8">
        <a
          href={socialLinks.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="font-garamond text-[14px] text-text hover:opacity-60 transition-opacity"
        >
          Twitter
        </a>
        <a
          href={socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="font-garamond text-[14px] text-text hover:opacity-60 transition-opacity"
        >
          Instagram
        </a>
      </div>
    </div>
  )
}
