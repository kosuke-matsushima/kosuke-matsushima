import Link from 'next/link'
import { type NavItem, footerLinks, footerDesktopGroups } from '@/lib/navigation'

function NavLink({ item }: { item: NavItem }) {
  const cls = item.external
    ? 'font-garamond text-[13px] text-text h-[30px] tracking-[0.05em] leading-[2] hover:opacity-60 transition-opacity'
    : 'font-serif text-[13px] text-text h-[30px] hover:opacity-60 transition-opacity'

  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {item.label}
      </a>
    )
  }
  return <Link href={item.href} className={cls}>{item.label}</Link>
}

export default function Footer() {
  return (
    <footer className="w-full bg-warm-gray">
      <div className="w-full flex flex-row tablet:flex-col tablet:items-start justify-between px-[145px] pt-8 pb-4 tablet:px-8 tablet:py-8 mobile:px-5 mobile:py-8 mobile:pb-6">
        <span className="font-serif text-[20px] text-text tracking-[0.1em] h-[88px] flex items-center flex-none">
          Kosuke Matsushima
        </span>

        {/* Desktop: 4 column groups */}
        <div className="flex flex-row flex-wrap justify-between w-[65%] mt-4 tablet:w-full tablet:mt-0 mobile:hidden">
          {footerDesktopGroups.map((group, i) => (
            <div key={i} className="flex flex-col">
              {group.map((item) => (
                <NavLink key={item.label} item={item} />
              ))}
            </div>
          ))}
        </div>

        {/* Mobile: single column flat list */}
        <div className="hidden mobile:flex flex-col w-full mt-2">
          {footerLinks.map((item) => (
            <NavLink key={item.label} item={item} />
          ))}
        </div>
      </div>
    </footer>
  )
}
