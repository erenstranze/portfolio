export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://erenstranze.github.io/portfolyo/"
).replace(/\/?$/, "/");

export const asset = (path: string) => `${basePath}${path}`;

export const site = {
  name: "Eren Uçan",
  firstName: "Eren",
  lastName: "Uçan",
  role: "Junior Front-End Developer",
  email: "erenucan26@gmail.com",
  github: "https://github.com/erenstranze",
  githubHandle: "erenstranze",
  linkedin:
    "https://www.linkedin.com/in/eren-u%C3%A7an-1b291439a/",
  location: "Eskişehir, Türkiye",
  coordinates: "39°46′N 30°31′E",
  university: "Anadolu Üniversitesi",
  program: "Front End",
  english: "B1",
  availability: "Staj / junior pozisyonlar için müsait",
  availabilityShort: "MÜSAİT",
  description:
    "Eskişehir merkezli junior front-end developer. Anadolu Üniversitesi Front End öğrencisi. KozaNOVA Gayrimenkul sitesini tasarladı ve geliştirdi. React, Next.js, TypeScript ve Tailwind ile erişilebilir arayüzler kuruyor.",
  url: siteUrl,
  cv: "/cv/eren-ucan-cv.pdf",
} as const;

export type Skill = {
  name: string;
  group: "Arayüz" | "Tasarım" | "Altyapı";
  note: string;
  proof: string;
};

export const skills: Skill[] = [
  {
    name: "HTML5",
    group: "Arayüz",
    note: "Semantik yapı, erişilebilir dokümanlar ve temiz landmark hiyerarşisi.",
    proof: "KozaNOVA · bu portfolyo",
  },
  {
    name: "CSS3",
    group: "Arayüz",
    note: "Grid, Flexbox, custom properties, responsive tasarım ve animasyon.",
    proof: "KozaNOVA · bu portfolyo",
  },
  {
    name: "JavaScript",
    group: "Arayüz",
    note: "ES6+, DOM, fetch, IntersectionObserver ve localStorage.",
    proof: "KozaNOVA",
  },
  {
    name: "React",
    group: "Arayüz",
    note: "Bileşen mimarisi, state yönetimi ve yeniden kullanılabilir arayüz parçaları.",
    proof: "Bu portfolyo",
  },
  {
    name: "Next.js",
    group: "Arayüz",
    note: "App Router, statik export, metadata API ve GitHub Pages deploy.",
    proof: "Bu portfolyo",
  },
  {
    name: "TypeScript",
    group: "Arayüz",
    note: "Tipli veri modelleri, güvenli bileşen propları ve sürdürülebilir kod.",
    proof: "Bu portfolyo",
  },
  {
    name: "Tailwind CSS",
    group: "Arayüz",
    note: "Tasarım tokenları, responsive utility'ler ve tutarlı bir arayüz dili.",
    proof: "Bu portfolyo",
  },
  {
    name: "Figma",
    group: "Tasarım",
    note: "Wireframe, tipografi ölçeği ve tasarım sistemi kurma.",
    proof: "Tasarım süreci",
  },
  {
    name: "Responsive Design",
    group: "Tasarım",
    note: "Mobil öncelikli kırılımlar, akışkan tipografi ve dokunma hedefleri.",
    proof: "KozaNOVA · bu portfolyo",
  },
  {
    name: "Motion",
    group: "Tasarım",
    note: "Anlamlı mikro etkileşimler, scroll reveal ve reduced-motion desteği.",
    proof: "Bu portfolyo",
  },
  {
    name: "Erişilebilirlik",
    group: "Tasarım",
    note: "Klavye navigasyonu, odak yönetimi, kontrast ve ekran okuyucu desteği.",
    proof: "Bu portfolyo",
  },
  {
    name: "Git & GitHub",
    group: "Altyapı",
    note: "Branch, commit, merge ve GitHub üzerinden yayın akışı.",
    proof: "Tüm projeler",
  },
  {
    name: "Vercel",
    group: "Altyapı",
    note: "Statik site deploy, önizleme ve production ortamı.",
    proof: "KozaNOVA",
  },
  {
    name: "GitHub Pages",
    group: "Altyapı",
    note: "Statik export, GitHub Actions ve Pages yayını.",
    proof: "Bu portfolyo",
  },
  {
    name: "SEO",
    group: "Altyapı",
    note: "Metadata, Open Graph, sitemap, robots ve yapılandırılmış veri.",
    proof: "KozaNOVA · bu portfolyo",
  },
  {
    name: "Performans",
    group: "Altyapı",
    note: "WebP + srcset, preload, görsel optimizasyonu ve hafif JS.",
    proof: "KozaNOVA",
  },
  {
    name: "i18n",
    group: "Altyapı",
    note: "TR/EN içerik yönetimi, dil değiştirme ve localStorage kalıcılığı.",
    proof: "KozaNOVA",
  },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  type: string;
  year: string;
  summary: string;
  description: string;
  stack: string[];
  live?: string;
  repo?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "kozanova",
    index: "01",
    title: "KozaNOVA Gayrimenkul",
    subtitle: "Müşteri projesi · Tasarım + Front-end",
    type: "Müşteri projesi",
    year: "2025 — 2026",
    summary:
      "Kocaeli merkezli bir gayrimenkul firması için tasarladığım ve geliştirdiğim kurumsal web sitesi.",
    description:
      "KozaNOVA için sıfırdan bir dijital vitrin kurdum: ilanlar, hizmetler, ekip, blog ve iletişim. Site TR/EN çalışıyor; görseller WebP olarak optimize edildi, sayfa hızı ve SEO temelleri baştan düşünüldü.",
    stack: ["HTML", "CSS", "JavaScript", "i18n", "SEO", "Vercel"],
    live: "https://www.kozanovagayrimenkul.com",
    image: "/images/kozanova/kozanova-desktop.webp",
    imageAlt:
      "KozaNOVA Gayrimenkul ana sayfasının masaüstü görünümü",
    featured: true,
  },
  {
    slug: "portfolio",
    index: "02",
    title: "Bu portfolyo",
    subtitle: "Kişisel proje · Tasarım + kod",
    type: "Kişisel proje",
    year: "2026",
    summary:
      "Kendi kimliğimi, işlerimi ve öğrenme yolculuğumu anlatan bu site; aynı zamanda kullandığım stack'in canlı bir örneği.",
    description:
      "Next.js App Router, React, TypeScript ve Tailwind CSS ile inşa edildi. İçerik statik export edilir, GitHub Actions ile GitHub Pages'e yayınlanır. Tasarım sistemi, erişilebilirlik ve motion katmanı bu projede birlikte çalışır.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Motion"],
    repo: "https://github.com/erenstranze/portfolyo",
    image: "/images/portfolio-preview.webp",
    imageAlt: "Eren Uçan portfolyosunun ana sayfa görünümü",
  },
];

export const timeline = [
  {
    year: "2025",
    title: "Anadolu Üniversitesi",
    detail: "Front End programına başladım; HTML, CSS ve JavaScript temellerini kurdum.",
  },
  {
    year: "2025 — 2026",
    title: "KozaNOVA Gayrimenkul",
    detail:
      "Müşteri isteğiyle kurumsal siteyi tasarladım ve geliştirdim. Proje canlıda.",
  },
  {
    year: "2026",
    title: "React & Next.js",
    detail:
      "Bileşen mimarisi, TypeScript ve Tailwind ile bu portfolyoyu inşa ettim.",
  },
];

export const socials = [
  { label: "GitHub", href: site.github, handle: "@erenstranze" },
  { label: "LinkedIn", href: site.linkedin, handle: "Eren Uçan" },
  { label: "E-posta", href: `mailto:${site.email}`, handle: site.email },
] as const;
