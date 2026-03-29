import Image from 'next/image'

type SectionHeaderProps = {
  number: string
  label: string
  numberWidth?: number
}

export default function SectionHeader({ number, label, numberWidth = 50 }: SectionHeaderProps) {
  const src = number === '01'
    ? '/images/num-01.webp'
    : number === '02'
    ? '/images/num-02.webp'
    : '/images/num-03.webp'

  return (
    <div className="flex items-center my-6">
      <Image
        src={src}
        alt={number}
        width={numberWidth}
        height={Math.round(numberWidth * 0.7)}
        className="mr-[10px]"
        style={{ width: numberWidth, height: 'auto' }}
      />
      <span className="font-serif text-[20px] text-text tracking-[0.05em]">
        {label}
      </span>
      <span className="ml-6 h-[1px] w-[160px] mobile:w-[80px] bg-text flex-none" />
    </div>
  )
}
