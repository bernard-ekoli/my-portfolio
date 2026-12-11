export const profile = {
  introduction: "Hey, I'm",
  displayName: "Bernard Ekoli.",
  headline: "Full-Stack & Applied AI Engineer",
  availability: "Open to remote opportunities",
  description:
    "I build web applications, backend systems and AI-powered products. From the first line of code to deployment.",
  technologies: ["React", "Next.js", "TypeScript", "Node.js", "Python", "FastAPI"],
  links: {
    github: "https://www.github.com/bernard-ekoli",
    email: "bernardedetekoli@gmail.com",
    cv: "/Bernard_Ekoli_CV.pdf",
  },
  about: {
    heading: "About me",
    paragraphs: [
      "I'm Bernard, a self-taught software engineer from Nigeria. I've been building software since 2022, starting with web development before moving into backend systems and applied AI.",
      "Most of my experience comes from building actual products and working with clients. I've launched my own SaaS, developed business platforms, and founded EkoliX, where I work on software product ideas.",
      "Right now, I'm building Obeten, an AI-powered job discovery platform, and TheNigerianHotels, a hotel discovery and booking platform for a client.",
      "I enjoy working across the entire stack, whether that's designing an interface, structuring a database, building an API or integrating an AI system. I'm also learning React Native to extend my work into mobile applications.",
      "I'm currently open to remote engineering opportunities and interested in working with teams that build useful software.",
    ],
    details: [
      { label: "Location", value: "Nigeria" },
      { label: "Working since", value: "2022" },
      { label: "Focus", value: "Full-Stack Engineering & Applied AI" },
      { label: "Currently building", value: "Obeten and TheNigerianHotels" },
      { label: "Availability", value: "Remote opportunities" },
    ],
  },
} as const
