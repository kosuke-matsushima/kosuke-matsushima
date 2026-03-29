import type { Metadata } from 'next'
import Link from 'next/link'
import { getNewsBySlug, getAllNewsSlugs } from '@/lib/data'

export function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = getNewsBySlug(params.slug)
  return { title: item?.title ?? 'お知らせ' }
}

export default function NewsDetailPage({ params }: { params: { slug: string } }) {
  const item = getNewsBySlug(params.slug)

  if (!item) {
    return (
      <div className="flex flex-col items-center w-full py-20">
        <p className="font-serif text-[18px] text-text">記事が見つかりません</p>
        <Link href="/news" className="btn-outline font-serif text-text mt-8">
          お知らせ一覧へ
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        <p className="font-lato text-[14px] text-sub-text mb-4">{item.date}</p>
        <h1 className="font-serif text-[32px] mobile:text-[24px] text-text tracking-[0.05em] leading-[1.6] mb-12">
          {item.title}
        </h1>
        <div className="font-serif font-light text-[18px] text-text leading-[2]">
          <p>{item.body}</p>
        </div>
        <div className="mt-16 flex justify-center">
          <Link href="/news" className="btn-outline font-serif text-text">
            お知らせ一覧へ
          </Link>
        </div>
      </div>
    </div>
  )
}
