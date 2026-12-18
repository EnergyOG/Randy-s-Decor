import img1 from "../assets/gallery/178b7845-7a7d-4b6b-b231-de5659040def.jpg";
import img2 from "../assets/gallery/91668493-6168-49e5-8d3e-724fa76cfa92.jpg";
import img3 from "../assets/gallery/evelina-friman-hw_sKmjb0ns-unsplash.jpg";
import img4 from "../assets/gallery/elizabeth-kendall-wedding-ceremony-1221-83dd56098d6b451d84aad5ed21fcef2b.jpg";
import img5 from "../assets/gallery/1767705169948.webp";
import img6 from "../assets/gallery/pexels-soulseeker-14703685.jpg";
import img7 from "../assets/gallery/3-1.jpg.webp";
import img8 from "../assets/gallery/colorful-birthday-setup-stockcake.jpg.webp";
import img9 from "../assets/gallery/Corporate Events.jpg";
import img10 from "../assets/gallery/corporate-event-2-1.jpg";
import img11 from "../assets/gallery/corporate-party-floor-setup.jpg";
import img12 from "../assets/gallery/Happy_birthday4 copy.png";
import img13 from "../assets/gallery/66618054_478905222683357_5482248106414872597_n.jpg";
import img14 from "../assets/gallery/attachment-1721740057364-2.webp";
import img15 from "../assets/gallery/Setting-up-stage.jpg";
import img16 from "../assets/gallery/Wedding.jpeg";
import img17 from "../assets/gallery/zigzag-img-2.jpg";

export const CATEGORIES = [
  "Wedding",
  "Birthday",
  "Corporate Events",
  "Naming Ceremonies",
  "Private Parties",
  "Funeral",
];

// A small colour per category, used for the dot next to its name.
export const CATEGORY_DOT = {
  Wedding: "bg-rose-400",
  Birthday: "bg-amber-400",
  "Corporate Events": "bg-brand-600",
  "Naming Ceremonies": "bg-emerald-500",
  "Private Parties": "bg-violet-500",
  Funeral: "bg-slate-500",
};

export const GALLERY = [
  { id: 3, title: "Outdoor wedding aisle", category: "Wedding", image: img3 },
  { id: 9, title: "Corporate banquet", category: "Corporate Events", image: img9 },
  { id: 8, title: "Colourful birthday setup", category: "Birthday", image: img8 },
  { id: 4, title: "Ceremony flower arch", category: "Wedding", image: img4 },
  { id: 14, title: "Stage flowers", category: "Naming Ceremonies", image: img14 },
  { id: 15, title: "Party stage setup", category: "Private Parties", image: img15 },
  { id: 1, title: "Reception floral decor", category: "Funeral", image: img1 },
  { id: 10, title: "Modern event lounge", category: "Corporate Events", image: img10 },
  { id: 7, title: "Birthday table decor", category: "Birthday", image: img7 },
  { id: 6, title: "Rustic table setting", category: "Wedding", image: img6 },
  { id: 5, title: "Naming ceremony balloons", category: "Naming Ceremonies", image: img5 },
  { id: 17, title: "Zigzag canopy", category: "Private Parties", image: img17 },
  { id: 11, title: "Party floor lighting", category: "Corporate Events", image: img11 },
  { id: 2, title: "Ceremony arrangement", category: "Funeral", image: img2 },
  { id: 12, title: "Cake and balloons", category: "Birthday", image: img12 },
  { id: 13, title: "Traditional decor", category: "Naming Ceremonies", image: img13 },
  { id: 16, title: "Elegant table decor", category: "Wedding", image: img16 },
];
