import Link from 'next/link';
import { FooterGlobe } from '@/components/illustrations/FooterGlobe';
import { Icon, type IconName } from '@/components/icons/Icon';
import { Container } from '@/components/ui/Container';
import {
  APP_STORE_URL,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PLAY_STORE_URL,
  TWITTER_URL,
} from '@/lib/config';

const EXPLORAR_LINKS = [
  { href: '/mapa', label: 'Mapa' },
  { href: '/mapa', label: 'Puntos ecológicos' },
  { href: '/recicladores', label: 'Recicladores' },
  { href: '/reportar', label: 'Reportes' },
] as const;

const APRENDER_LINKS = [
  { href: '/aprender', label: 'Guías de reciclaje' },
  { href: '/aprender', label: 'Consejos' },
  { href: '/datos-abiertos', label: 'Datos ambientales' },
  { href: '/aprender', label: 'Noticias' },
] as const;

const NOSOTROS_LINKS = [
  { href: '/sobre-nosotros', label: 'Sobre nosotros' },
  { href: '/sobre-nosotros', label: 'Aliados' },
  { href: '/datos-abiertos', label: 'Transparencia' },
  { href: '/contacto', label: 'Contacto' },
] as const;

const SOCIAL: { href: string; label: string; icon: IconName }[] = [
  { href: TWITTER_URL, label: 'Twitter', icon: 'lucide:twitter' },
  { href: INSTAGRAM_URL, label: 'Instagram', icon: 'lucide:instagram' },
  { href: FACEBOOK_URL, label: 'Facebook', icon: 'lucide:facebook' },
];

const linkClass = 'text-sm text-muted transition-colors hover:text-foreground';
const headingClass = 'text-xs font-semibold uppercase tracking-wider text-foreground';
const COPYRIGHT_YEAR = 2026;

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className={headingClass}>{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: IconName;
}) {
  if (!href) {
    return (
      <span
        className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-border text-muted opacity-50"
        aria-label={`${label} (próximamente)`}
      >
        <Icon name={icon} className="h-4 w-4" />
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-border text-muted transition-colors hover:border-primary/30 hover:text-primary"
    >
      <Icon name={icon} className="h-4 w-4" />
    </a>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-semibold text-foreground"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-primary-muted text-primary">
                <Icon name="lucide:sprout" className="h-4 w-4" aria-hidden />
              </span>
              <span className="text-lg tracking-tight">EcoBogotá</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Construyamos juntos una Bogotá más limpia, verde y consciente.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIAL.map((s) => (
                <SocialIcon key={s.label} {...s} />
              ))}
            </div>
            <div className="mt-6 space-y-2 text-sm text-muted">
              <p className="flex items-center gap-2">
                <Icon name="lucide:map-pin" className="h-4 w-4 shrink-0 text-primary" />
                Bogotá, Colombia
              </p>
              <p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            {(PLAY_STORE_URL || APP_STORE_URL) && (
              <div className="mt-6 flex flex-wrap gap-2">
                {PLAY_STORE_URL && (
                  <a
                    href={PLAY_STORE_URL}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-foreground px-3 py-2 text-xs font-medium text-background"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="lucide:smartphone" className="h-3.5 w-3.5" />
                    Google Play
                  </a>
                )}
                {APP_STORE_URL && (
                  <a
                    href={APP_STORE_URL}
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-md)] bg-foreground px-3 py-2 text-xs font-medium text-background"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="lucide:smartphone" className="h-3.5 w-3.5" />
                    App Store
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-5">
            <FooterColumn title="Explorar" links={EXPLORAR_LINKS} />
            <FooterColumn title="Aprender" links={APRENDER_LINKS} />
            <FooterColumn title="Nosotros" links={NOSOTROS_LINKS} />
          </div>

          <div className="flex items-center justify-center lg:col-span-3">
            <FooterGlobe />
          </div>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-sm text-muted">
            © {COPYRIGHT_YEAR} EcoBogotá — Plataforma ambiental de Bogotá
          </p>
          <nav
            aria-label="Enlaces legales"
            className="flex flex-wrap justify-center gap-x-5 gap-y-2"
          >
            {(
              [
                { href: '/privacidad', label: 'Privacidad' },
                { href: '/terminos', label: 'Términos' },
                { href: '/contacto', label: 'Contacto' },
                { href: '/cookies', label: 'Cookies' },
              ] as const
            ).map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </footer>
  );
}
