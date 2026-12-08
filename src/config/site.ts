export type SocialType = "whatsapp" | "telegram" | "github" | "instagram";

export type SocialLink = {
  type: SocialType;
  label: string;
  /** Empty string means the URL is not known yet. Render disabled, never "#". */
  href: string;
  /** Owner note. Not shown as a fake link. */
  todo?: string;
};

export type ProjectPreview = {
  dark: string;
  light: string;
  kind: "tools" | "anime";
  /** The supplied dark asset is byte-identical to the light screenshot. */
  darkUsesLightImage?: boolean;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  domain: string;
  href: string;
  tagline: string;
  description: string;
  features: readonly string[];
  tags: readonly string[];
  status: "Live";
  /** Real countable figure only. */
  stat?: { value: number; label: string };
  preview: ProjectPreview;
};

export type ServiceCard = {
  title: string;
  description: string;
  href?: string;
  soon?: boolean;
};

const DEFAULT_SITE_URL = "https://jedannn.my.id";

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

/** Prefer VITE_SITE_URL (this runtime) or NEXT_PUBLIC_SITE_URL. Confirm the real origin. */
export function getSiteUrl(): string {
  const vite = import.meta.env.VITE_SITE_URL;
  const next = typeof process !== "undefined" ? process.env.NEXT_PUBLIC_SITE_URL : undefined;
  const value = (typeof vite === "string" && vite) || (typeof next === "string" && next) || DEFAULT_SITE_URL;
  return stripTrailingSlash(value);
}

export function absoluteUrl(path: string): string {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

export const site = {
  name: "Jedannn",
  role: "Bikin tools web, katalog anime, dan musik",
  navigation: {
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    mainLabel: "Navigasi utama",
    footerLabel: "Navigasi footer",
    homeLinkLabel: "Kembali ke Home",
  },
  labels: {
    skipToContent: "Lewati ke konten",
    verified: "Terverifikasi",
    projectsCta: "Lihat Project",
    whatsappCta: "Hubungi via WhatsApp",
    openProject: "Buka project",
    openWebsite: "Buka Website",
    newTab: "buka di tab baru",
    live: "live",
    focus: "Fokus",
    comingSoon: "Segera hadir",
    activeChannels: "kanal aktif",
    socialLinks: "Tautan sosial",
  },
  description: "Semua tautan dan project saya di satu halaman.",
  verified: true,
  hero: {
    bannerAlt: "Karakter ilustrasi berambut biru dan bermata ungu",
    visualLabel: "Ilustrasi identitas Jedannn",
    statsLabel: "Statistik situs",
    eyebrow: "jedannn.my.id",
    intro:
      "Saya bikin tiga situs yang bisa dibuka dari browser, tanpa instal. All Tools isinya 15 tools gratis, JedannNime isinya katalog anime dari MyAnimeList, dan Jedannn Music buat dengerin lagu.",
    poweredBy: "Dibuat oleh Jedannn",
  },
  stats: [
    { value: 3, label: "Live Projects" },
    { value: 15, label: "Tools" },
  ],
  socials: [
    { type: "whatsapp", label: "WhatsApp", href: "https://wa.me/6285819646958" },
    { type: "telegram", label: "Telegram", href: "https://t.me/jedannnarcyh" },
    // TODO: ganti href dengan URL GitHub asli. Kosong = tidak jadi tautan mati.
    { type: "github", label: "GitHub", href: "", todo: "TODO: URL GitHub asli" },
    // TODO: tambahkan Instagram hanya jika URL asli sudah ada.
    // { type: "instagram", label: "Instagram", href: "", todo: "TODO: URL Instagram asli" },
  ] satisfies readonly SocialLink[],
  projects: [
    {
      id: "all-tools",
      index: "01",
      title: "Jedannn All Tools Platform",
      domain: "app.jedannn.my.id",
      href: "https://app.jedannn.my.id/",
      tagline: "15 tools gratis di satu tempat.",
      description:
        "Kumpulan tools gratis untuk APK premium, streaming, downloader, game, dan editor. Bisa dibuka dari laptop maupun ponsel tanpa instalasi.",
      features: [
        "Katalog 15 tools dengan kategori, filter, dan pencarian.",
        "Halaman profil, favorit tersimpan, login dengan Google, dan mode tamu.",
        "Tema terang dan gelap.",
        "Sorotan: Dengar Musik, JedannNime, All-in-One Downloader, Remove BG, HD Photo, Game Center.",
      ],
      tags: ["Tools Platform", "Google Login", "Light/Dark", "Next.js"],
      status: "Live",
      stat: { value: 15, label: "tools" },
      preview: {
        dark: "/projects/app-dark.webp",
        light: "/projects/app-light.webp",
        kind: "tools",
        darkUsesLightImage: true,
      },
    },
    {
      id: "jedannnime",
      index: "02",
      title: "JedannNime",
      domain: "anime.jedannn.my.id",
      href: "https://anime.jedannn.my.id/",
      tagline: "Katalog anime dari MyAnimeList lewat Jikan v4. Isinya judul, skor, musim, dan fakta.",
      description:
        "Katalog dan arsip anime dengan penomoran indeks (JN-01, Indeks 01, dan seterusnya). Datanya dari MyAnimeList lewat API tidak resmi (Tenrai / Jikan v4).",
      features: [
        "Halaman Beranda, Cari (shortcut / atau Ctrl+K), Musim, Top, Genre, dan Jadwal tayang.",
        "Bagian Musim ini, Peringkat, Akan tayang, dan Jelajah genre.",
        "Pencarian cepat dari katalog, bukan pemutar video.",
        "Tidak ada streaming dan tidak ada unduhan.",
      ],
      // TODO: isi tech stack yang benar untuk JedannNime. Jangan menebak framework.
      tags: ["Katalog Anime", "Jikan API v4", "Pencarian Cepat"],
      status: "Live",
      preview: {
        dark: "/projects/anime-dark.webp",
        light: "/projects/anime-light.webp",
        kind: "anime",
        darkUsesLightImage: true,
      },
    },
    {
      id: "jedannn-music",
      index: "03",
      title: "Jedannn Music",
      domain: "music.jedannn.my.id",
      href: "https://music.jedannn.my.id/",
      tagline: "Pemutar musik di browser. Ada Hits Indonesia dan rilisan terbaru.",
      description:
        "Buat dengerin musik. Ada Hits Indonesia dan rilisan terbaru.",
      features: [
        // TODO: konfirmasi fitur berikut pada aplikasi sebelum publish.
        "Jelajahi musik berdasarkan mood seperti Santai, Semangat, Fokus, dan Game.",
        "Sorotan Hits Indonesia dan Rilis Terbaru.",
        "Pilihan tampilan terang dan gelap.",
      ],
      // TODO: konfirmasi label kategori terhadap aplikasi; tech stack belum diverifikasi.
      tags: ["Music Streaming", "Light/Dark"],
      status: "Live",
      preview: {
        dark: "/projects/music-dark.webp",
        light: "/projects/music-light.webp",
        kind: "tools",
      },
    },
  ] satisfies readonly Project[],
  /** Kept from the old page so the item is not deleted. No real URL yet. */
  comingSoon: [
    {
      title: "Digital Store",
      description: "Belum ada produknya. Diisi nanti kalau sudah siap.",
      status: "Segera hadir",
    },
  ],
  about: {
    // TODO: ganti dengan bio asli. Jangan mengarang riwayat.
    bio: "Saya bikin dan rawat tiga situs di halaman ini, semuanya bisa dibuka dari browser tanpa instal. All Tools isinya 15 tools gratis, JedannNime isinya katalog anime dari MyAnimeList, dan Jedannn Music buat dengerin lagu. Kalau ada yang error, kabari saya di WhatsApp.",
    skills: ["Developer", "Creator", "Tech Enthusiast"],
  },
  services: [
    {
      title: "Digital Services",
      description: "Tanya soal layanan atau project",
      soon: true,
    },
    {
      title: "WhatsApp",
      description: "Chat untuk informasi lebih lanjut",
      href: "https://wa.me/6285819646958",
    },
  ] satisfies readonly ServiceCard[],
  contact: {
    intro: "Chat saya di WhatsApp atau Telegram kalau mau kolaborasi atau nanya sesuatu.",
    links: [
      {
        label: "WhatsApp",
        detail: "Chat langsung",
        href: "https://wa.me/6285819646958",
      },
      {
        label: "Telegram",
        detail: "@jedannnarcyh",
        href: "https://t.me/jedannnarcyh",
      },
      // GitHub masuk ke sini setelah TODO URL diisi.
    ],
  },
  footerLabel: "Dibuat oleh",
} as const;
