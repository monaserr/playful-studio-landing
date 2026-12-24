// All photography is bundled locally in public/images/ (Unsplash License —
// see README.md for the full credit table). No hotlinked images.
const img = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const heroPhotos = [
  { src: img("hero-team.jpg"), alt: "Creative team planning with colourful sticky notes in a bright studio", label: "IN THE STUDIO", tilt: "-2deg" },
  { src: img("hero-branding.jpg"), alt: "Brand colour swatches and design work spread across a studio desk", label: "BRAND DAY", tilt: "1.6deg" },
  { src: img("hero-shoot.jpg"), alt: "Photo studio set with lights and a white backdrop ready for a shoot", label: "SHOOT DAY", tilt: "-1.4deg" },
  { src: img("hero-product.jpg"), alt: "Black headphones photographed on a bright yellow background", label: "FRESH PACKS", tilt: "2deg" },
];

export const services = [
  { icon: "◉", tone: "c-coral", title: "Brand Identity", text: "Logos, colour systems and voices with a personality you can hear from across the room.", points: ["Strategy & naming", "Logo & visual system", "Brand guidelines"] },
  { icon: "▣", tone: "c-yellow", title: "Web Design", text: "Fast, joyful websites that feel like a party and convert like a machine.", points: ["UX & UI design", "Creative development", "CMS & e-commerce"] },
  { icon: "▶", tone: "c-teal", title: "Motion & Social", text: "Loops, reels and launch films built to stop thumbs mid-scroll.", points: ["Animation & 3D", "Social toolkits", "Campaign assets"] },
  { icon: "✿", tone: "c-pink", title: "Packaging", text: "Shelf-shouting packs people photograph before they even open them.", points: ["Pack design", "Unboxing moments", "Retail displays"] },
];

export const filters = [
  { id: "all", label: "All ✦" },
  { id: "branding", label: "Branding" },
  { id: "web", label: "Web" },
  { id: "motion", label: "Motion" },
  { id: "packaging", label: "Packaging" },
];

export const projects = [
  { cat: "branding", tone: "t1", word: "NOODLE CLUB", title: "Noodle Club", meta: "Branding · 2026", text: "A ramen bar identity with slurp-powered type.", src: img("work-noodle-club.jpg"), alt: "Bowl of ramen with egg, greens and chopsticks" },
  { cat: "web", tone: "t2", word: "orbit°", title: "Orbit Finance", meta: "Web · 2026", text: "A fintech site that makes dashboards feel like games.", src: img("work-orbit.jpg"), alt: "Analytics dashboard with colourful charts on a screen" },
  { cat: "motion", tone: "t3", word: "BOUNCE!", title: "Bounce Festival", meta: "Motion · 2025", text: "Kinetic posters that literally jump off the wall.", src: img("work-bounce.jpg"), alt: "Festival crowd under confetti and stage lights" },
  { cat: "packaging", tone: "t4", word: "FIZZ POP", title: "Fizz Pop Soda", meta: "Packaging · 2025", text: "Collectible cans in six loud flavours.", src: img("work-fizz-pop.jpg"), alt: "Tall glasses of strawberry fizzy drinks with lime" },
  { cat: "web", tone: "t5", word: "plant parent", title: "Plant Parent", meta: "Web · 2025", text: "An e-shop for people who name their monstera.", src: img("work-plant-parent.jpg"), alt: "Small succulent in a mint-green pot" },
  { cat: "branding", tone: "t6", word: "KITE&CO", title: "Kite & Co", meta: "Branding · 2024", text: "A travel studio identity that always points up.", src: img("work-kite-co.jpg"), alt: "Travel flat-lay with a map, camera and backpack" },
];

export const steps = [
  { title: "Pop the brief", text: "A 45-minute call. We ask nosy questions, you spill the dream, we sketch live." },
  { title: "Fizz the ideas", text: "Three bold directions in seven days — moodfilms, type tests and zero safe options." },
  { title: "Build it loud", text: "Design and development in weekly drops, so you always see real progress." },
  { title: "Launch & learn", text: "We ship, measure the smiles, then tune the fizz for round two." },
];

export const voices = [
  { quote: "Our launch sold out in a weekend. The brand does the shouting so we don't have to.", name: "Salma R.", role: "Founder, Noodle Club (concept)", src: img("voice-salma.jpg"), alt: "Portrait of a laughing woman in a red top" },
  { quote: "They turned our dull dashboard into the page users screenshot and share.", name: "Omar K.", role: "Product Lead, Orbit (concept)", src: img("voice-omar.jpg"), alt: "Portrait of a smiling man in a white t-shirt" },
  { quote: "Fast, funny and weirdly organised. Every Friday drop felt like a gift.", name: "Lina M.", role: "CMO, Fizz Pop (concept)", src: img("voice-lina.jpg"), alt: "Portrait of a woman in a striped shirt" },
];

export const stats = [
  { value: 48, label: "launches shipped" },
  { value: 12, label: "industries fizzed" },
  { value: 97, label: "% happy humans" },
  { value: 7, label: "days to first draft" },
];
