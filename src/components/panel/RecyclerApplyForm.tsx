'use client';

import { useActionState, useEffect, useState } from 'react';
import { applyRecyclerAction } from '@/app/actions/recyclers';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function RecyclerApplyForm() {
  const [state, action, pending] = useActionState(applyRecyclerAction, null);
  const [coords, setCoords] = useState({ lat: 4.6097, lng: -74.0817 });

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition((pos) => {
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
  }, []);

  return (
    <Card className="mt-6">
      <form action={action} className="space-y-4">
        <CardTitle className="text-primary">Solicitar verificación</CardTitle>
        <input type="hidden" name="latitude" value={coords.lat} />
        <input type="hidden" name="longitude" value={coords.lng} />
        <Input name="name" required placeholder="Nombre o razón social" />
        <Input name="association" placeholder="Asociación (opcional)" />
        <Input name="address" required placeholder="Dirección" />
        <Input name="materials" required placeholder="Materiales (separados por coma)" />
        <Input name="schedule" required placeholder="Horario de atención" />
        <Input name="whatsapp" placeholder="WhatsApp" />
        {state?.error && <Alert variant="error">{state.error}</Alert>}
        <Button type="submit" disabled={pending}>
          {pending ? 'Enviando…' : 'Enviar solicitud'}
        </Button>
      </form>
    </Card>
  );
}
