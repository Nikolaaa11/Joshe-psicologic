'use client';

import { useState } from 'react';

export function Entrar() {
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function entrar(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setEnviando(true);
    setError('');
    const clave = String(new FormData(ev.currentTarget).get('clave') ?? '');
    try {
      const r = await fetch('/api/panel/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clave }),
      });
      const res = (await r.json().catch(() => ({}))) as { ok?: boolean; mensaje?: string };
      if (r.ok && res.ok) {
        window.location.href = '/panel';
        return;
      }
      setError(res.mensaje ?? 'No se ha podido entrar. Inténtalo de nuevo.');
    } catch {
      setError('No hay conexión con el servidor. Revisa tu conexión e inténtalo de nuevo.');
    }
    setEnviando(false);
  }

  return (
    <form className="campo" onSubmit={entrar}>
      <label htmlFor="clave">Contraseña</label>
      <input
        id="clave"
        name="clave"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'error-clave' : undefined}
      />
      {error && (
        <p className="campo__error" id="error-clave" role="alert">
          {error}
        </p>
      )}
      <button className="boton boton--ancho" type="submit" disabled={enviando}>
        {enviando ? 'Entrando' : 'Entrar'}
      </button>
    </form>
  );
}
