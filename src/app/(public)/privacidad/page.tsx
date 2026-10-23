import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal/LegalPage';
import { CONTACT_EMAIL, LEGAL_LAST_UPDATED } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Política de privacidad de EcoBogotá.',
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de privacidad"
      description={`Borrador para revisión legal. Última actualización: ${LEGAL_LAST_UPDATED}.`}
    >
      <p>
        EcoBogotá recopila datos mínimos para operar la plataforma: email, nombre
        opcional, ubicación en reportes y fotos que envíes voluntariamente.
      </p>
      <h2>Datos que tratamos</h2>
      <ul>
        <li>Cuenta: email, nombre, rol.</li>
        <li>Reportes: coordenadas, descripción, imagen opcional.</li>
        <li>Clasificaciones: estadísticas de uso y material detectado.</li>
      </ul>
      <h2>Finalidad</h2>
      <p>
        Mejorar el servicio ambiental en Bogotá, moderar reportes y publicar datos
        abiertos agregados sin datos personales identificables.
      </p>
      <h2>Contacto</h2>
      <p>
        Consultas:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline">
          {CONTACT_EMAIL}
        </a>
        . Ver también <Link href="/terminos">términos de uso</Link> y{' '}
        <Link href="/cookies">cookies</Link>.
      </p>
    </LegalPage>
  );
}
