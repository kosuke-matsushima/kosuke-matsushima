import Link from 'next/link'

type EssayCardProps = {
  category: string
  title: string
  description: string
  date: string
  href: string
  image?: string
}

export default function EssayCard({
  category,
  title,
  description,
  date,
  href,
  image,
}: EssayCardProps) {
  return (
    <Link href={href} className="essay-card block w-[31%] tablet:w-[48%] mobile:w-full mb-16 tablet:mb-8 hover:opacity-90 transition-opacity">
      <div className="flex flex-col w-full">
        <div className="flex items-center justify-between mb-5">
          <span className="bg-text text-white font-serif text-[13px] tracking-[0.05em] leading-[1.5] px-4 py-[3px]">
            {category}
          </span>
        </div>
        <h3 className="font-serif text-[16px] font-black tracking-[0.1em] leading-[1.6] mb-5 tablet:text-[20px] w-full max-w-[316px]">
          {title}
        </h3>
        <p className="font-sans font-light text-[12px] text-sub-text leading-[1.6]">
          {description}
        </p>
        <div className="h-[1px] bg-sub-text mt-4" />
        <span className="font-sans font-light text-[11px] text-sub-text leading-[1.5] mt-4 tablet:text-[12px]">
          {date}
        </span>
        {image && (
          <div className="relative w-full h-[180px] mt-4 tablet:h-[240px] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-400 essay-card-image"
              style={{ backgroundImage: `url(${image})` }}
            />
          </div>
        )}
      </div>
    </Link>
  )
}
