export type Project = {
  title: string;
  slug: string;
  role: string;
  period: string;
  status: string;
  category: string;
  link?: string;
  short: string;
  stack: string[];
  featured?: boolean;
  group: "principal" | "selected" | "enterprise";
};

export const projects: Project[] = [
  {
    title: "Mundifigus",
    slug: "mundifigus",
    role: "Co-Founder & Full-Stack Developer",
    period: "2026 / Actualidad",
    status: "Producción",
    category: "Marketplace + gamificación + real-time",
    link: "https://mundifigus.com/",
    short:
      "Plataforma digital para coleccionistas de figuritas del Mundial 2026 con álbum virtual, marketplace interno, pagos, chat real-time, geolocalización, ranking, logros, perfil de usuario y sección informativa World Cup 2026.",
    stack: ["Next.js", "NestJS", "MongoDB", "Socket.IO", "Mercado Pago", "Three.js", "Capacitor"],
    featured: true,
    group: "principal"
  },
  {
    title: "Little Memories",
    slug: "little-memories",
    role: "Full-Stack Developer",
    period: "2026",
    status: "Producción / carga de catálogo",
    category: "E-commerce personalizado + NFC",
    link: "https://littlememories.com.ar/",
    short:
      "E-commerce completo con panel administrativo, productos avanzados, variantes por color/tamaño/precio/fotos, checkout, Mercado Pago, Cloudinary, páginas personalizadas vinculadas a NFC y sistema de órdenes real-time.",
    stack: ["Next.js", "NestJS", "MongoDB", "Mercado Pago", "Cloudinary", "Socket.IO"],
    featured: true,
    group: "principal"
  },
  {
    title: "Nestienda / Flufy",
    slug: "nestienda-flufy",
    role: "Co-Founder & Full-Stack Developer",
    period: "2024 / 2025",
    status: "Cerrado luego de 4 meses en producción",
    category: "SaaS multiempresa + OMS + suscripciones",
    short:
      "Plataforma SaaS para negocios con gestión multiempresa, tiendas, productos, adicionales complejos, órdenes en tiempo real, roles, permisos, personalización visual, QR por local, suscripciones y Mercado Pago por tienda.",
    stack: ["Next.js", "NestJS", "MongoDB", "Socket.IO", "Mercado Pago", "Clean Architecture"],
    featured: true,
    group: "principal"
  },
  {
    title: "Jedify",
    slug: "jedify",
    role: "Full-Stack Developer / Frontend-focused",
    period: "2021 / 2022",
    status: "Proyecto corporativo",
    category: "Enterprise internal platform",
    short:
      "Aplicación web corporativa para Motorola y Newsan orientada a carga, revisión y aprobación de evidencias por SKU, con dashboards, tablas CRUD, roles/permisos, archivos y exportaciones Excel.",
    stack: ["React", "TypeScript", "Material UI", "Java", "Excel exports", "GitLab"],
    featured: true,
    group: "enterprise"
  },
  {
    title: "NesDuel",
    slug: "nesduel",
    role: "Co-Founder & Full-Stack Developer",
    period: "2026 / Actualidad",
    status: "Beta abierta / Play Store ready",
    category: "Competitive puzzle tactical real-time game",
    link: "http://nesduel.com/",
    short:
      "Juego competitivo mobile-first 1v1 en tiempo real con matchmaking, salas privadas, ranking, social/friends, tablero sincronizado, dificultad validada con BFS, i18n ES/EN, métricas y build mobile con Capacitor.",
    stack: ["Next.js", "NestJS", "Socket.IO", "PostgreSQL", "Kysely", "Capacitor", "Three.js"],
    featured: true,
    group: "selected"
  },
  {
    title: "Nes Consulting",
    slug: "nes-consulting",
    role: "Independent Technical Project",
    period: "2026",
    status: "Online",
    category: "Static-first web platform + automation",
    link: "https://nes-consulting.com/",
    short:
      "Proyecto técnico independiente con más de 100 páginas, SEO técnico, formulario de leads, panel admin, métricas, Turso e integraciones con Telegram y Discord para notificar oportunidades comerciales.",
    stack: ["Astro", "Turso", "TypeScript", "Telegram Bot/API", "Discord Webhooks", "Admin Dashboard"],
    group: "selected"
  },
  {
    title: "Nesbytes",
    slug: "nesbytes",
    role: "Creative Frontend / Premium UI Lab",
    period: "2026",
    status: "Online",
    category: "Premium UI + 3D web experience",
    link: "https://nesbytes.net/",
    short:
      "Proyecto visual técnico con UI bionic premium, interacciones 3D, mouse effects, parallax, nodos tecnológicos, carrusel creativo, lluvia biónica y narrativa visual de alto impacto.",
    stack: ["Next.js", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind CSS", "TypeScript"],
    group: "selected"
  }
];
