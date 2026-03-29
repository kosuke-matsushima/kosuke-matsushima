import type { Metadata } from 'next'
import Link from 'next/link'
import { getEssayBySlug, getAllEssaySlugs } from '@/lib/data'

export function generateStaticParams() {
  return getAllEssaySlugs().map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const column = getEssayBySlug(params.slug)
  return {
    title: column?.title ?? 'エッセイ',
  }
}

export default function ColumnDetailPage({ params }: { params: { slug: string } }) {
  const column = getEssayBySlug(params.slug)

  if (!column) {
    return (
      <div className="flex flex-col items-center w-full py-20">
        <p className="font-serif text-[18px] text-text">記事が見つかりません</p>
        <Link href="/column" className="btn-outline font-serif text-text mt-8">
          エッセイ一覧へ
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        <div className="mb-8">
          <span className="bg-text text-white font-serif text-[13px] tracking-[0.05em] px-4 py-[3px]">
            {column.category}
          </span>
        </div>

        <h1 className="font-serif text-[32px] mobile:text-[24px] text-text tracking-[0.05em] leading-[1.6] mb-4">
          {column.title}
        </h1>

        <p className="font-lato text-[14px] text-sub-text mb-12">
          {column.date}
        </p>

        <div className="font-serif font-light text-[18px] mobile:text-[16px] text-text leading-[2] space-y-6">
          {column.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link href="/column" className="btn-outline font-serif text-text">
            エッセイ一覧へ
          </Link>
        </div>
      </div>
    </div>
  )
}
