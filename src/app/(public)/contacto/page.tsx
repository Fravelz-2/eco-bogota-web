import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { CONTACT_EMAIL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Contacta al equipo de EcoBogotá.',
};

export default function ContactPage() {
  return (
    <Container size="default" className="py-16">
      <PageHeader
        title="Contacto"
        description="¿Preguntas, alianzas o soporte? Escríbenos."
      />
      <form
        className="space-y-4"
        action={`mailto:${CONTACT_EMAIL}`}
        method="post"
        encType="text/plain"
      >
        <Input id="name" name="name" label="Nombre" required />
        <Input id="email" name="email" label="Email" type="email" required />
        <div className="w-full">
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Mensaje
          </label>
          <textarea
            id="message"
            name="body"
            rows={5}
            required
            className="w-full rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted transition-colors hover:border-primary/30 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </div>
        <Button type="submit">Enviar email</Button>
      </form>
      <p className="mt-6 text-sm text-muted">
        También puedes escribir directamente a{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </Container>
  );
}
