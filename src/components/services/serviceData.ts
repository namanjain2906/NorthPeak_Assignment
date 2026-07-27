export type Service = {
  title: string
  description: string
  icon: string
}

export const services: Service[] = [
  {
    title: 'Web Design',
    description:
      'Crafting visually stunning, user-focused interfaces that strengthen your brand and create memorable digital experiences.',
    icon: 'palette',
  },
  {
    title: 'Web Development',
    description:
      'Building fast, scalable, and responsive websites using modern technologies with performance at the core.',
    icon: 'code',
  },
  {
    title: 'UI/UX Design',
    description:
      'Designing intuitive user journeys and seamless interactions that keep users engaged and drive conversions.',
    icon: 'layout',
  },
  {
    title: 'SEO Optimization',
    description:
      'Improving your website’s visibility with technical SEO, performance optimization, and search-friendly structure.',
    icon: 'search',
  },
  {
    title: 'Brand Identity',
    description:
      'Creating cohesive digital identities through typography, color systems, and visual storytelling.',
    icon: 'sparkles',
  },
  {
    title: 'Maintenance & Support',
    description:
      'Keeping your website secure, up-to-date, and running smoothly with ongoing support and performance monitoring.',
    icon: 'shield',
  },
]