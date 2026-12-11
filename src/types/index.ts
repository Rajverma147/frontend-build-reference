export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  category: string;
  href: string;
}

export interface EditorialItem {
  id: string;
  title: string;
  lines: string[];
  ctaLabel: string;
  image: string;
  alt: string;
  href: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  href: string;
  isBrandTile?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLink[];
}
