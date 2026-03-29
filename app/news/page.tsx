import type { Metadata } from 'next'
import Link from 'next/link'
import { newsItems } from '@/lib/data'

export const metadata: Metadata = {
  title: 'お知らせ',
}

export default function NewsPage() {
  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        <h1 className="font-serif text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-12">
          お知らせ
        </h1>
        <div className="space-y-8">
          {newsItems.map((item) => (
            <Link key={item.slug} href={`/news/${item.slug}`} className="flex flex-row tablet:flex-col items-start justify-start group">
              <span className="font-lato text-[14px] text-sub-text mr-10 tablet:mr-0 tablet:text-[12px] mb-[10px]">
                {item.date}
              </span>
              <span className="font-serif text-[14px] font-black text-text leading-[1.25] tablet:text-[20px] group-hover:opacity-60 transition-opacity">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
