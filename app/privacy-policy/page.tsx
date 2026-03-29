import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col items-center w-full py-20">
      <div className="w-full max-w-text tablet:w-[80%] mobile:px-5">
        <h1 className="font-serif text-[36px] mobile:text-[28px] text-text tracking-[0.1em] leading-[1.7] mb-12">
          プライバシーポリシー
        </h1>
        <div className="font-serif font-light text-[16px] text-text leading-[2] space-y-8">
          <section>
            <h2 className="font-serif text-[20px] text-text mb-4">個人情報の取り扱いについて</h2>
            <p>
              当サイトでは、お問い合わせの際に個人情報（お名前、メールアドレス等）をご提供いただく場合があります。
              取得した個人情報は、お問い合わせへの対応以外の目的では使用いたしません。
            </p>
          </section>
          <section>
            <h2 className="font-serif text-[20px] text-text mb-4">アクセス解析について</h2>
            <p>
              当サイトでは、サイトの利用状況を把握するためにアクセス解析ツールを使用する場合があります。
              データは匿名で収集されており、個人を特定するものではありません。
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
