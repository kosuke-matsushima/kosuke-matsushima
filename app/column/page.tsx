import type { Metadata } from 'next'
import EssayCard from '@/components/EssayCard'
import { essays } from '@/lib/data'

export const metadata: Metadata = {
  title: 'エッセイ',
}

export default function ColumnPage() {
  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-[80%] mobile:w-[90%]">
        <h1 className="font-serif text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-12">
          エッセイ
        </h1>
        <div className="flex flex-wrap justify-between gap-y-8">
          {essays.map((e) => (
            <EssayCard key={e.href} {...e} />
          ))}
        </div>
      </div>
    </div>
  )
}
