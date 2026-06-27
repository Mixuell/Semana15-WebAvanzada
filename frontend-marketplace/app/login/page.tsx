'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useEffect, useState } from 'react';
import { API_URL } from '@/lib/api';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('admin@marketplace.com');
  const [password, setPassword] = useState('Admin123');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (searchParams.get('logout')) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      document.cookie = 'token=; path=/; max-age=0';
      document.cookie = 'role=; path=/; max-age=0';
      router.replace('/login');
    }
  }, [router, searchParams]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'No se pudo iniciar sesion.');
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.user.role);
      document.cookie = `token=${data.token}; path=/; max-age=28800; SameSite=Lax`;
      document.cookie = `role=${data.user.role}; path=/; max-age=28800; SameSite=Lax`;
      router.push(data.user.role === 'ADMIN' ? '/admin' : '/');
      router.refresh();
    } catch {
      setMessage('No se pudo conectar con el backend.');
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-950">Iniciar sesion</h1>
      <p className="mt-2 text-slate-600">Usa una cuenta ADMIN para entrar al panel.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Correo</span>
          <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        <button className="w-full rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">
          Ingresar
        </button>
        {message && <p className="text-sm font-medium text-red-600">{message}</p>}
      </form>

      <p className="mt-5 text-sm text-slate-600">
        No tienes cuenta?{' '}
        <Link className="font-semibold text-emerald-700" href="/register">
          Registrate
        </Link>
      </p>
      <div className="mt-4 rounded-md bg-slate-100 p-4 text-sm text-slate-700">
        ADMIN: admin@marketplace.com / Admin123
        <br />
        CUSTOMER: customer@marketplace.com / Customer123
      </div>
    </section>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
