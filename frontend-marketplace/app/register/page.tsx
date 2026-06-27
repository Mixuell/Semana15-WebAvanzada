'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { API_URL } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'No se pudo registrar.');
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      document.cookie = `token=${data.token}; path=/; max-age=28800; SameSite=Lax`;
      document.cookie = `role=${data.user.role}; path=/; max-age=28800; SameSite=Lax`;
      router.push('/');
      router.refresh();
    } catch {
      setMessage('No se pudo conectar con el backend.');
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-950">Registro</h1>
      <p className="mt-2 text-slate-600">Las cuentas nuevas se crean con rol CUSTOMER.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Nombre</span>
          <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Correo</span>
          <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <button className="w-full rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">
          Crear cuenta
        </button>
        {message && <p className="text-sm font-medium text-red-600">{message}</p>}
      </form>

      <p className="mt-5 text-sm text-slate-600">
        Ya tienes cuenta?{' '}
        <Link className="font-semibold text-emerald-700" href="/login">
          Inicia sesion
        </Link>
      </p>
    </section>
  );
}
