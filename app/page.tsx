import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import SectionHeader from '@/components/SectionHeader'
import ProjectCard from '@/components/ProjectCard'
import EssayCard from '@/components/EssayCard'
import { projects, essays, newsItems } from '@/lib/data'

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Site Title */}
      <div className="w-full flex justify-center mobile:justify-start mobile:pl-5 pt-10 pb-8">
        <h1 className="font-garamond text-[20px] text-text tracking-[0.15em]">
          Kosuke Matsushima
        </h1>
      </div>

      {/* Hero Section */}
      <ScrollReveal
        role="img"
        aria-label="松島宏佑 ポートレート"
        className="grayscale-bg relative w-full h-[680px] mobile:h-[325px] flex items-center justify-center px-[120px] mobile:px-4 overflow-hidden"
        translateX={-80}
        delay={600}
        duration={1600}
        easing="ease"
      >
        <span className="relative z-10" />
      </ScrollReveal>

      {/* About Section Header */}
      <ScrollReveal
        className="w-full max-w-text tablet:w-[80%] flex items-center pt-20 pb-8"
        translateX={-30}
        delay={200}
        duration={1400}
      >
        <Image
          src="/images/num-01.webp"
          alt="01"
          width={40}
          height={28}
          className="mr-[10px]"
          style={{ width: 40, height: 'auto' }}
        />
        <span className="font-serif text-[20px] text-text tracking-[0.26em]">
          プロフィール
        </span>
        <span className="ml-6 h-[1px] w-[160px] mobile:w-[80px] bg-text flex-none" />
      </ScrollReveal>

      {/* About Text Section */}
      <ScrollReveal
        className="w-full max-w-text tablet:w-[80%] pb-20"
        translateX={-50}
        delay={200}
        duration={1400}
      >
        <h2 className="font-serif font-normal text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-[52px]">
          科学、芸術、霊性のあわいに作品を<br />生む現代芸術家
        </h2>
        <div className="font-serif font-normal text-[18px] text-text leading-[2] w-[593px] max-w-full mb-16 space-y-8">
          <p>自然の神秘に惹かれ、大学で素粒子物理学を学ぶ。</p>
          <p>地元の宮城県が東日本大震災で被災。沿岸部の町に移住し、NPOを創業。多くの生と死、人と自然の社会の歪みに触れる。</p>
          <p>コンサルティングファーム、戦略デザインファームで経験を積んだ後、ふと、詩を書きはじめたことをきっかけに、2018年、アーティストとしての活動を開始。</p>
          <p>詩を紡ぐ中で、目に見えないものの存在を感じるようになり、生とは、死とは、生命とは、いのちとは、といった問いが頭から離れなくなる。現在は、科学、芸術、霊性のあいだを行き来しながら、芸術作品の創作に挑んでいる。</p>
        </div>
        <Link href="/about" className="btn-outline font-serif text-text">
          私について
        </Link>
      </ScrollReveal>

      {/* Projects Section Header */}
      <ScrollReveal
        className="w-full flex items-center justify-center pt-20 pb-8 tablet:w-[80%]"
        translateX={30}
        delay={200}
        duration={1400}
      >
        <div className="w-[80%] mobile:w-full">
          <SectionHeader number="02" label="プロジェクト" numberWidth={50} />
        </div>
      </ScrollReveal>

      {/* Projects List */}
      <ScrollReveal
        className="w-full flex flex-col items-center"
        translateX={50}
        delay={500}
        duration={1600}
      >
        <div className="w-[80%] flex flex-wrap justify-between">
          {projects.map((p) => (
            <ProjectCard key={p.number} {...p} />
          ))}
        </div>

        <div className="w-[80%] flex justify-center mt-8 mobile:mt-0 mb-0">
          <Link href="/works" className="btn-outline font-serif text-text">
            プロジェクト一覧
          </Link>
        </div>
      </ScrollReveal>

      {/* Column Section Header */}
      <ScrollReveal
        className="w-full flex justify-center pt-20 pb-8 mobile:w-full"
        translateX={-30}
        delay={200}
        duration={1400}
      >
        <div className="w-[80%]">
          <SectionHeader number="03" label="エッセイ" numberWidth={50} />
        </div>
      </ScrollReveal>

      {/* Column List */}
      <ScrollReveal
        className="w-full flex flex-col items-center pb-20"
        translateX={-50}
        delay={500}
        duration={1600}
      >
        <div className="w-[80%] flex flex-wrap justify-between">
          {essays.map((e) => (
            <EssayCard key={e.href} {...e} />
          ))}
        </div>

        <div className="w-[80%] flex justify-center mt-8">
          <Link href="/column" className="btn-outline font-serif text-text">
            エッセイ一覧
          </Link>
        </div>
      </ScrollReveal>

      {/* News Section Header */}
      <ScrollReveal
        className="w-full max-w-text tablet:w-[80%] flex items-center pt-20 pb-8"
        translateX={-30}
        delay={200}
        duration={1400}
      >
        <div className="flex items-center my-6">
          <span className="font-garamond text-[28px] text-text italic mr-[10px] opacity-60">04</span>
          <span className="font-serif text-[20px] text-text tracking-[0.05em]">お知らせ</span>
          <span className="ml-6 h-[1px] w-[160px] mobile:w-[80px] bg-text flex-none" />
        </div>
      </ScrollReveal>

      {/* News List */}
      <div className="w-full max-w-text tablet:w-[80%] pb-10 mobile:px-5">
        {newsItems.map((item, i) => (
          <div key={i} className="flex flex-col items-start mb-[30px]">
            <span className="font-lato text-[14px] text-sub-text tablet:text-[12px] mb-[10px]">
              {item.date}
            </span>
            <span className="font-serif text-[14px] font-black text-text leading-[1.25] tablet:text-[20px]">
              {item.title}
            </span>
          </div>
        ))}
      </div>

      <div className="w-[80%] flex justify-center mt-8 mb-14 mobile:mt-[45px] mobile:mb-14">
        <Link href="/news" className="btn-outline font-serif text-text">
          お知らせ一覧
        </Link>
      </div>
    </div>
  )
}
