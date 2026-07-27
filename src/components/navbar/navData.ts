export type NavItem = {
  label: string
  href: string
  dropdown?: boolean
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services'},
  { label: 'Testimonials', href: '#testimonials'},
  { label: 'Pricing', href: '#pricing'},
  { label: 'Contact', href: '#contact'},
]

export const phoneNumber = '+1 (917) 998 8141'