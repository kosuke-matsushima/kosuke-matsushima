import Link from 'next/link'

type ProjectCardProps = {
  number: string
  title: string
  englishTitle: string
  description: string
  place: string
  category: string
  team: string
  image: string
  href: string
}

export default function ProjectCard({
  number,
  title,
  englishTitle,
  description,
  place,
  category,
  team,
  image,
  href,
}: ProjectCardProps) {
  return (
    <Link href={href} className="project-card block w-full tablet:w-[48%] mobile:w-full mb-8 tablet:mb-[30px]">
      <div className="flex flex-row tablet:flex-col">
        {/* Image */}
        <div
          className="project-image relative w-[calc(66%-24px)] h-[320px] tablet:w-full tablet:h-[240px] mr-6 tablet:mr-0 flex-none"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})`, filter: 'grayscale(1)', transition: 'filter 0.4s ease' }}
          />
        </div>

        {/* Text */}
        <div className="w-[34%] tablet:w-full border-t border-text pt-0 flex flex-col">
          <span className="font-garamond text-[18px] leading-[1.6] mt-[22px] mb-[15px] mobile:text-[20px]">
            {number}
          </span>
          <span className="font-serif text-[18px] font-black tracking-[0.1em] leading-[1.6] mb-[22px] mobile:text-[20px]">
            {englishTitle || title}
          </span>
          <p className="font-sans font-light text-[12px] text-sub-text leading-[1.6] mb-[10px]">
            {description}
          </p>
          <div className="mt-4">
            <p className="font-sans font-light text-[11px] text-sub-text leading-[1.5] tablet:text-[12px]">
              Place :&nbsp;{place}
            </p>
            <p className="font-sans font-light text-[11px] text-sub-text leading-[1.5] tablet:text-[12px]">
              Category :&nbsp;{category}
            </p>
            <p className="font-sans font-light text-[11px] text-sub-text leading-[1.5] tablet:text-[12px]">
              Team :&nbsp;{team}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
