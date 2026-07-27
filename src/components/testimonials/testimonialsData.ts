export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  review: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Founder",
    company: "Bloom Studio",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    review:
      "NorthPeak transformed our outdated website into a modern, high-performing experience. Communication was seamless, deadlines were met, and the final product exceeded our expectations.",
  },
  {
    id: 2,
    name: "Daniel Carter",
    role: "Marketing Director",
    company: "Nova Commerce",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    rating: 5,
    review:
      "The team understood our goals from day one. They delivered a responsive website that not only looks great but also significantly improved user engagement.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Operations Manager",
    company: "BrightNest",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    review:
      "Their attention to detail was outstanding. Performance, accessibility, and clean design were all handled exceptionally well. We couldn't be happier with the result.",
  },
  {
    id: 4,
    name: "James Walker",
    role: "CEO",
    company: "Atlas Ventures",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    rating: 5,
    review:
      "Working with NorthPeak felt like partnering with an in-house team. Every milestone was delivered on time, and the final launch went flawlessly.",
  },
  {
    id: 5,
    name: "Olivia Bennett",
    role: "Product Manager",
    company: "Pixel Forge",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    rating: 5,
    review:
      "Their ability to combine thoughtful design with clean development impressed everyone on our team. We'd absolutely work with them again.",
  },
  {
    id: 6,
    name: "Michael Chen",
    role: "Co-Founder",
    company: "Lumen Labs",
    image: "https://randomuser.me/api/portraits/men/36.jpg",
    rating: 5,
    review:
      "From planning to deployment, everything was handled professionally. Our new website is faster, easier to maintain, and better represents our brand.",
  },
];