import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';
import { LEGAL_LAST_UPDATED } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Términos de uso',
  description: 'Términos de uso de EcoBogotá.',
};

export default function TermsPage() {
  return (
    <LegalPage title="Términos de uso" description={`Borrador — ${LEGAL_LAST_UPDATED}.`}>
      <p>
        Al usar EcoBogotá aceptas utilizar la plataforma de forma responsable y veraz al
        reportar problemas ambientales.
      </p>
      <h2>Uso permitido</h2>
      <ul>
        <li>Consultar puntos ecológicos y recicladores verificados.</li>
        <li>Enviar reportes con ubicación real en Bogotá.</li>
        <li>Participar en retos educativos de la comunidad.</li>
      </ul>
      <h2>Prohibido</h2>
      <ul>
        <li>Reportes falsos o contenido ofensivo.</li>
        <li>Intentos de acceso no autorizado a paneles administrativos.</li>
      </ul>
    </LegalPage>
  );
}
