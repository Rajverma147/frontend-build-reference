import { FooterColumn, NavLink } from "@/types";

export const drawerNavLinks: NavLink[] = [
  { label: "NEW ARRIVALS", href: "#footwear" },
  { label: "FOOTWEAR", href: "#footwear" },
  { label: "OUTERWEAR", href: "#featured" },
  { label: "KNITWEAR", href: "#featured" },
  { label: "ACCESSORIES", href: "#gallery" },
  { label: "ABOUT US", href: "#about" },
  { label: "CONTACT", href: "#footer" },
];

export const footerColumns: FooterColumn[] = [
  {
    heading: "CONTACT",
    links: [
      { label: "Tel: 0455 667 714", href: "tel:0455667714" },
      {
        label: "Email: store@atticusfinchclothing.com.au",
        href: "mailto:store@atticusfinchclothing.com.au",
      },
    ],
  },
  {
    heading: "INFORMATION",
    links: [
      { label: "Shipping & Returns", href: "#footer" },
      { label: "Privacy Policy", href: "#footer" },
    ],
  },
  {
    heading: "FOLLOW",
    links: [
      { label: "Instagram: @atticusfinchclothing", href: "#gallery" },
    ],
  },
  {
    heading: "REGION",
    links: [{ label: "Australia | AUD", href: "#footer" }],
  },
];
