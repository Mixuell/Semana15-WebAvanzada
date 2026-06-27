import Link from 'next/link';
import { API_URL, formatPrice } from '@/lib/api';
import type { Category, Product } from '@/types/product';

async function getProducts(categoryId?: string): Promise<Product[]> {
  try {
    const params = categoryId ? `?categoryId=${categoryId}` : '';
    const response = await fetch(`${API_URL}/products${params}`, { cache: 'no-store' });

    if (!response.ok) {
      return [];
    }

    return response.json();
  } catch {
    return [];
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch(`${API_URL}/categories`, { cache: 'no-store' });

    if (!response.ok) {
      return [];
    }

    return response.json();
  } catch {
    return [];
  }
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string }>;
}) {
  const { categoryId } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(categoryId), getCategories()]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase text-emerald-700">Mini Marketplace</p>
        <h1 className="text-3xl font-bold text-slate-950">Productos disponibles</h1>
        <p className="max-w-2xl text-slate-600">
          Explora productos por categoria y revisa el detalle antes de comprar.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          className={`rounded-md border px-3 py-2 text-sm font-semibold ${
            !categoryId ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-slate-700'
          }`}
          href="/"
        >
          Todos
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            className={`rounded-md border px-3 py-2 text-sm font-semibold ${
              categoryId === String(category.id)
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-300 bg-white text-slate-700'
            }`}
            href={`/?categoryId=${category.id}`}
          >
            {category.nombre}
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          No hay productos para mostrar. Ejecuta el backend en el puerto 3001.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] bg-slate-100">
                <img
                  alt={product.nombre}
                  className="h-full w-full object-cover"
                  src={product.imageUrl || product.ImageUrl || 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=80'}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase text-slate-500">{product.Category?.nombre || 'Producto'}</p>
                <h2 className="mt-2 line-clamp-2 text-lg font-semibold text-slate-950">{product.nombre}</h2>
                <p className="mt-3 text-2xl font-bold text-emerald-700">{formatPrice(product.precio)}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{product.descripcion}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
