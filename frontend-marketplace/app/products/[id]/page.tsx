import Link from 'next/link';
import { notFound } from 'next/navigation';
import { API_URL, formatPrice } from '@/lib/api';
import type { Product } from '@/types/product';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(`${API_URL}/products/${id}`, { cache: 'no-store' });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error('No se pudo obtener el producto');
    }

    return response.json();
  } catch {
    return null;
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <Link className="text-sm font-medium text-emerald-700 hover:text-emerald-800" href="/">
        Volver al catalogo
      </Link>
      <article className="mt-6 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
        <img
          alt={product.nombre}
          className="h-80 w-full object-cover"
          src={product.imageUrl || product.ImageUrl || 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=80'}
        />
        <div className="p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            {product.Category?.nombre || `Producto #${product.id}`}
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-950">{product.nombre}</h1>
          <p className="mt-4 text-4xl font-bold text-emerald-700">{formatPrice(product.precio)}</p>
          <p className="mt-6 text-lg leading-8 text-slate-700">{product.descripcion}</p>
        </div>
      </article>
    </section>
  );
}
