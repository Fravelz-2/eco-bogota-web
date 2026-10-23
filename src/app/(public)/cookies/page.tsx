import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { LEGAL_LAST_UPDATED } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Uso de cookies en EcoBogotá.',
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Política de cookies"
      description={`Borrador — ${LEGAL_LAST_UPDATED}.`}
    >
      <p>
        Usamos cookies esenciales para mantener tu sesión (`ecobogota_token`) y
        preferencias de tema en el navegador.
      </p>
      <p>
        No usamos cookies de publicidad de terceros. Las analíticas agregadas pueden
        añadirse en el futuro con consentimiento explícito.
      </p>
    </LegalPage>
  );
}
