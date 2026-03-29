import type { Metadata } from 'next'
import Link from 'next/link'
import { getProjectBySlug, getAllProjectSlugs } from '@/lib/data'

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const work = getProjectBySlug(params.slug)
  return {
    title: work?.title ?? 'プロジェクト',
  }
}

export default function WorkDetailPage({ params }: { params: { slug: string } }) {
  const work = getProjectBySlug(params.slug)

  if (!work) {
    return (
      <div className="flex flex-col items-center w-full py-20">
        <p className="font-serif text-[18px] text-text">作品が見つかりません</p>
        <Link href="/works" className="btn-outline font-serif text-text mt-8">
          プロジェクト一覧へ
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        {/* Hero image */}
        <div className="relative w-full h-[400px] tablet:h-[280px] mobile:h-[200px] mb-12 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${work.image})`, filter: 'grayscale(1)' }}
          />
        </div>

        {/* Number + Title */}
        <span className="font-garamond text-[16px] text-sub-text block mb-2">
          {work.number}
        </span>
        <h1 className="font-serif text-[32px] mobile:text-[24px] text-text tracking-[0.05em] leading-[1.6] mb-12">
          {work.title}
        </h1>

        {/* Body paragraphs */}
        <div className="font-serif font-light text-[18px] mobile:text-[16px] text-text leading-[2] mb-12 space-y-6">
          {work.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Metadata */}
        <div className="border-t border-text pt-6 space-y-2 mb-16">
          <p className="font-sans font-light text-[13px] text-sub-text">
            Place :&nbsp;{work.place}
          </p>
          <p className="font-sans font-light text-[13px] text-sub-text">
            Category :&nbsp;{work.category}
          </p>
          <p className="font-sans font-light text-[13px] text-sub-text">
            Team :&nbsp;{work.team}
          </p>
        </div>

        {/* Back link */}
        <div className="flex justify-center">
          <Link href="/works" className="btn-outline font-serif text-text">
            プロジェクト一覧へ
          </Link>
        </div>
      </div>
    </div>
  )
}
