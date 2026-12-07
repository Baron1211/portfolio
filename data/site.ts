// ─────────────────────────────────────────────────────────────
//  SITE CONFIG — edit everything personal in this one file.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Jairo Viktor",
  fullName: "Assian Victor Vinsaint",
  tagline: "Building what's next.",
  designation: ["Technology", "Engineering", "Innovation"],
  roles: ["Digital Architect", "Developer", "Entrepreneur", "Cybersecurity"],
  intro: "I turn ideas into digital experiences, products and systems.",
  yearsExperience: "9+",
  availability: { open: true, label: "Available for select projects" },
  // Drop your photo into /public/images and set the path, e.g. "/images/portrait.jpg"
  portrait: "/images/portrait.jpg" as string | null,
  portraitAlt: "/images/portrait-2.jpg" as string | null,
  url: "https://jairoviktor.techoasisltd.com",
  contact: {
    email: "Victor@techoasisltd.com",
    whatsapp: "https://wa.me/233536287926",
    whatsappLabel: "+233 53 628 7926",
    // Handle: @JairoViktor — verify these URLs match your real profiles
    socials: [
      { id: "facebook", label: "Facebook", href: "https://www.facebook.com/JairoViktor" },
      { id: "instagram", label: "Instagram", href: "https://www.instagram.com/JairoViktor" },
      { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@JairoViktor" },
      { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@JairoViktor" },
    ],
  },
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const expertise = [
  { n: "01", title: "Software Engineering", text: "Building scalable software, platforms and systems." },
  { n: "02", title: "Web Development", text: "Modern websites, web applications, e-commerce and digital platforms." },
  { n: "03", title: "Mobile Development", text: "iOS and Android applications." },
  { n: "04", title: "Cybersecurity", text: "Security research, ethical hacking, penetration testing concepts and security awareness." },
  { n: "05", title: "Product Architecture", text: "Turning ideas into structured, scalable digital products." },
  { n: "06", title: "Entrepreneurship", text: "Building companies, products, teams and technology-driven businesses." },
];
