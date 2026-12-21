export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  backgroundImage?: string;
  productId: string;
  productName: string;
  image: { desktop: string; mobile?: string; alt: string };
  theme: { background: string; accent: string; text: string };
  primary: { label: string; href: `/${string}` | `#${string}` };
  secondary: { label: string };
}
