import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'お問い合わせ',
}

export default function ContactPage() {
  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        <h1 className="font-serif text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-12">
          お問い合わせ
        </h1>
        <p className="font-serif font-light text-[18px] text-text leading-[2] mb-12">
          お問い合わせは、以下のメールアドレスまたはSNSよりお願いいたします。
        </p>
        <div className="space-y-4">
          <p className="font-serif text-[16px] text-text">
            <a
              href="https://twitter.com/mattsunn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-60 transition-opacity"
            >
              Twitter: @mattsunn
            </a>
          </p>
          <p className="font-serif text-[16px] text-text">
            <a
              href="https://www.instagram.com/kosuke.matsushima/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-60 transition-opacity"
            >
              Instagram: @kosuke.matsushima
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
