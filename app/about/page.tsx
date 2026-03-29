import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '私について',
}

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        <h1 className="font-serif text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-12">
          私について
        </h1>
        <p className="font-serif text-[18px] text-text leading-[1.7] mb-4">
          科学、芸術、霊性のあわいに作品を生む現代芸術家
        </p>
        <div className="font-serif font-light text-[18px] text-text leading-[2] space-y-6">
          <p>
            自然の神秘に惹かれ、大学で素粒子物理学を学ぶ。
          </p>
          <p>
            地元の宮城県が東日本大震災で被災。沿岸部の町に移住し、NPOを創業。多くの生と死、人と自然の社会の歪みに触れる。
          </p>
          <p>
            コンサルティングファーム、戦略デザインファームで経験を積んだ後、ふと、詩を書きはじめたことをきっかけに、2018年、アーティストとしての活動を開始。
          </p>
          <p>
            詩を紡ぐ中で、目に見えないものの存在を感じるようになり、生とは、死とは、生命とは、いのちとは、といった問いが頭から離れなくなる。現在は、科学、芸術、霊性のあいだを行き来しながら、芸術作品の創作に挑んでいる。
          </p>
        </div>
      </div>
    </div>
  )
}
