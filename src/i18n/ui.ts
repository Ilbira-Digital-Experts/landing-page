export const LANGS = ['es', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

// Agenda de Fabián en Google Calendar (franjas de 30 min). Es el destino del
// único CTA principal del sitio: siempre a través de components/BookingLink.astro.
export const BOOKING_URL = 'https://calendar.app.google/EGrDaNfbeRMD2y37A';

export const LINKEDIN_URL = 'https://www.linkedin.com/company/ilbirade';

// Textos de interfaz compartidos (nav, footer, botones). El contenido largo de
// cada página vive en su propio archivo, no aquí.
export const ui = {
  es: {
    nav: {
      queHacemos: 'Qué hacemos',
      metodo: 'Método',
      casos: 'Casos',
      elMotor: 'El motor',
      recursos: 'Recursos',
      equipo: 'Equipo',
      contacto: 'Contacto',
    },
    subnav: {
      auditoria: 'Auditoría AgentOps',
      implementacion: 'Implementación de agentes',
      gestionado: 'AgentOps gestionado',
      formacion: 'Formación',
    },
    cta: 'Reservar 30 min con Fabián',
    ctaShort: 'Reservar 30 min',
    ctaNote: 'La llamada de encaje es gratuita.',
    sampleCta: 'Ver un ejemplo de revisión',
    opensInNewTab: 'se abre en una pestaña nueva',
    linkedinLabel: 'Ilbira en LinkedIn',
    langSwitchLabel: 'Cambiar idioma',
    langSwitchTo: 'English',
    mainNavLabel: 'Navegación principal',
    footerNavLabel: 'Navegación del pie de página',
    homeLabel: 'Ilbira Digital Experts — inicio',
    openMenuLabel: 'Abrir menú',
    footerTagline: 'Observabilidad, control de coste y criterio técnico verificable desde el día uno.',
    footerRights: 'Todos los derechos reservados.',
    footerLocation: 'Granada, España',
    privacyLink: 'Política de privacidad',
    coverLetterLink: 'Carta de presentación',
    readMore: 'Leer más',
    publishedOn: 'Publicado el',
    noPosts: 'Todavía no hay artículos publicados.',
    pendingTranslation: 'Traducción en camino. Mientras tanto, disponible en español.',
  },
  en: {
    nav: {
      queHacemos: 'What we do',
      metodo: 'Method',
      casos: 'Examples',
      elMotor: 'The engine',
      recursos: 'Resources',
      equipo: 'Team',
      contacto: 'Contact',
    },
    subnav: {
      auditoria: 'AgentOps Audit',
      implementacion: 'Agent implementation',
      gestionado: 'Managed AgentOps',
      formacion: 'Training',
    },
    cta: 'Book 30 min with Fabián',
    ctaShort: 'Book 30 min',
    ctaNote: 'The fit call is free.',
    sampleCta: 'See a sample review',
    opensInNewTab: 'opens in a new tab',
    linkedinLabel: 'Ilbira on LinkedIn',
    langSwitchLabel: 'Switch language',
    langSwitchTo: 'Español',
    mainNavLabel: 'Main navigation',
    footerNavLabel: 'Footer navigation',
    homeLabel: 'Ilbira Digital Experts — home',
    openMenuLabel: 'Open menu',
    footerTagline: 'Observability, cost control, and verifiable technical judgment from day one.',
    footerRights: 'All rights reserved.',
    footerLocation: 'Granada, Spain',
    privacyLink: 'Privacy policy',
    coverLetterLink: 'Letter of introduction',
    readMore: 'Read more',
    publishedOn: 'Published on',
    noPosts: 'No articles published yet.',
    pendingTranslation: 'Translation pending. Available in Spanish for now.',
  },
} as const;

export function useUI(lang: Lang) {
  return ui[lang] ?? ui[DEFAULT_LANG];
}

// Rutas con el mismo slug en ambos idiomas — el selector de idioma solo
// necesita cambiar el prefijo /es|en, nunca el resto del path.
export function pathWithLang(pathname: string, lang: Lang): string {
  const rest = pathname.replace(/^\/(es|en)(\/|$)/, '/');
  return `/${lang}${rest}`.replace(/\/+$/, '') || `/${lang}`;
}

export function getLangFromPathname(pathname: string): Lang {
  const match = pathname.match(/^\/(es|en)(\/|$)/);
  return (match?.[1] as Lang) ?? DEFAULT_LANG;
}

// Anclas de sección — mismas en ambos idiomas, igual que los slugs. Son destino
// de enlaces compartidos (LinkedIn, UTM): no renombrar sin redirigir.
export const ANCHORS = {
  datos: 'datos',
  permisos: 'permisos',
  control: 'control',
  formacion: 'formacion',
  facturas: 'facturas',
} as const;

export function auditHref(lang: Lang, anchor?: keyof typeof ANCHORS): string {
  const base = `/${lang}/que-hacemos/auditoria-agentops`;
  return anchor ? `${base}#${ANCHORS[anchor]}` : base;
}

export function trainingHref(lang: Lang): string {
  return `/${lang}/que-hacemos#${ANCHORS.formacion}`;
}

export function sampleHref(lang: Lang): string {
  return `/${lang}/casos#${ANCHORS.facturas}`;
}
