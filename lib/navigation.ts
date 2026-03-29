// ---------------------------------------------------------------------------
// lib/navigation.ts – Shared navigation links
// ---------------------------------------------------------------------------

export type NavItem = { label: string; href: string; external?: boolean }

/** Navigation links used in MobileMenu */
export const mobileNavLinks: NavItem[] = [
  { label: 'ホーム', href: '/' },
  { label: '私について', href: '/about' },
  { label: 'プロジェクト', href: '/works' },
  { label: 'エッセイ', href: '/column' },
  { label: 'お知らせ', href: '/news' },
  { label: 'お問い合わせ', href: '/contact' },
]

/** All links used in the Footer (internal + external) */
export const footerLinks: NavItem[] = [
  { label: 'ホーム', href: '/' },
  { label: 'プロジェクト', href: '/works' },
  { label: 'エッセイ', href: '/column' },
  { label: 'お知らせ', href: '/news' },
  { label: 'お問い合わせ', href: '/contact' },
  { label: 'プライバシーポリシー', href: '/privacy-policy' },
  { label: 'Instagram', href: 'https://www.instagram.com/kosuke.matsushima/', external: true },
  { label: 'Twitter', href: 'https://twitter.com/mattsunn', external: true },
]

/** Desktop footer groups (4 columns) */
export const footerDesktopGroups: NavItem[][] = [
  footerLinks.slice(0, 2),
  footerLinks.slice(2, 4),
  footerLinks.slice(4, 6),
  footerLinks.slice(6, 8),
]
