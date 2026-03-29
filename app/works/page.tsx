import type { Metadata } from 'next'
import Link from 'next/link'
import { projects } from '@/lib/data'

export const metadata: Metadata = {
  title: 'プロジェクト',
}

export default function WorksPage() {
  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-[80%] mobile:w-[90%]">
        <h1 className="font-serif text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-12">
          プロジェクト
        </h1>
        <div className="grid grid-cols-2 tablet:grid-cols-1 gap-8">
          {projects.map((p) => (
            <Link key={p.number} href={p.href} className="project-card group block">
              <div
                className="relative w-full h-[280px] tablet:h-[200px] mb-4 overflow-hidden"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:sepia transition-all duration-500"
                  style={{ backgroundImage: `url(${p.image})`, filter: 'grayscale(1)' }}
                />
              </div>
              <span className="font-garamond text-[14px] text-sub-text">{p.number}</span>
              <h2 className="font-serif text-[18px] text-text tracking-[0.05em] leading-[1.6] mt-1">
                {p.title}
              </h2>
              <p className="font-sans font-light text-[12px] text-sub-text mt-1">
                {p.place} / {p.category}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
