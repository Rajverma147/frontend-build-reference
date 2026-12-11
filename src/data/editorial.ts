import { EditorialItem, GalleryItem } from "@/types";

export const featuredEditorials: EditorialItem[] = [
  {
    id: "nn07",
    title: "NN.07",
    lines: ["Copenhagen", "Outerwear & Tailoring", "Autumn / Winter"],
    ctaLabel: "SHOP NOW",
    image: "/images/featured-1.jpg",
    alt: "NN.07 outerwear lookbook",
    href: "#featured",
  },
  {
    id: "fracap",
    title: "FRACAP",
    lines: ["Handcrafted in Italy", "M120 Alpine Boots", "Full-Grain Leather"],
    ctaLabel: "SHOP NOW",
    image: "/images/featured-2.jpg",
    alt: "Fracap handcrafted leather boots",
    href: "#footwear",
  },
  {
    id: "fred-perry",
    title: "FRED PERRY",
    lines: ["Twin-Tipped Polo", "Fine Merino & Piqué", "Classic Fit"],
    ctaLabel: "SHOP NOW",
    image: "/images/featured-3.jpg",
    alt: "Fred Perry burgundy polo shirt",
    href: "#featured",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gallery-1",
    image: "/images/gallery-1.jpg",
    alt: "Atticus Finch Clothing storefront window",
    href: "#gallery",
  },
  {
    id: "gallery-2",
    image: "/images/gallery-2.jpg",
    alt: "Striped heavyweight knit cardigan lookbook",
    href: "#gallery",
  },
  {
    id: "gallery-3",
    image: "/images/gallery-3.jpg",
    alt: "Urban street style tailored outerwear",
    href: "#gallery",
  },
  {
    id: "gallery-4",
    image: "/images/gallery-4.jpg",
    alt: "NN.07 x Atticus Finch collaboration tile",
    href: "#gallery",
    isBrandTile: true,
  },
  {
    id: "gallery-5",
    image: "/images/gallery-5.jpg",
    alt: "Winter coat editorial lookbook",
    href: "#gallery",
  },
  {
    id: "gallery-6",
    image: "/images/gallery-6.jpg",
    alt: "Leather weekend bag & menswear accessories",
    href: "#gallery",
  },
];
