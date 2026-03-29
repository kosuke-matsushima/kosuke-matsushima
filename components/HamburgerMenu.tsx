'use client'

import { useState, useEffect } from 'react'
import MobileMenu from './MobileMenu'

export default function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Desktop hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-[30px] top-[40px] z-50 flex h-[50px] w-[50px] flex-col items-end justify-center mobile:hidden group"
        style={{
          transform: isVisible ? 'scale(1, 1)' : 'scale(0.01, 1)',
          transformOrigin: 'center right',
          transition: 'transform 1000ms ease',
        }}
        aria-label="メニューを開く"
      >
        <span className="block h-[1px] w-[45px] bg-black mb-[10px] transition-all duration-300 group-hover:w-[40px]" />
        <span className="block h-[1px] w-[30px] bg-black mb-[10px] transition-all duration-300 group-hover:w-[40px]" />
        <span className="block h-[1px] w-[35px] bg-black transition-all duration-300 group-hover:w-[40px]" />
      </button>

      {/* Mobile hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed right-[20px] top-[20px] z-50 hidden h-[50px] w-[50px] flex-col items-end justify-center mobile:flex"
        style={{
          transform: isVisible ? 'scale(1, 1)' : 'scale(0.01, 1)',
          transformOrigin: 'center right',
          transition: 'transform 1000ms ease',
        }}
        aria-label="メニューを開く"
      >
        <span className="block h-[1px] w-[45px] bg-black mb-[10px] transition-all duration-300" />
        <span className="block h-[1px] w-[30px] bg-black mb-[10px] transition-all duration-300" />
        <span className="block h-[1px] w-[35px] bg-black transition-all duration-300" />
      </button>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
