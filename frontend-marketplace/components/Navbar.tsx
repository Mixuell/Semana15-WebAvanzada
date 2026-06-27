import Link from 'next/link';
import { cookies } from 'next/headers';

export default async function Navbar() {
  const cookieStore = await cookies();
  const role = cookieStore.get('role')?.value;
  const isLoggedIn = Boolean(cookieStore.get('token')?.value);

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold text-slate-950">
          Mini Marketplace
        </Link>
        <div className="flex items-center gap-3 text-sm font-medium">
          <Link className="text-slate-700 transition hover:text-slate-950" href="/">
            Productos
          </Link>
          {role === 'ADMIN' && (
            <Link className="text-slate-700 transition hover:text-slate-950" href="/admin">
              Admin
            </Link>
          )}
          {isLoggedIn ? (
            <Link className="rounded-md bg-slate-950 px-3 py-2 text-white transition hover:bg-slate-800" href="/login?logout=1">
              Salir
            </Link>
          ) : (
            <Link className="rounded-md bg-slate-950 px-3 py-2 text-white transition hover:bg-slate-800" href="/login">
              Ingresar
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
