import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-6xl font-semibold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-foreground">
        Página no encontrada
      </h1>
      <p className="mt-2 max-w-md text-muted">
        La página que buscas no existe o fue movida.
      </p>
      <Button href="/" className="mt-8">
        Volver al inicio
      </Button>
    </Container>
  );
}
