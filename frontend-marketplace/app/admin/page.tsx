'use client';

import { FormEvent, useEffect, useState } from 'react';
import { API_URL, authHeaders, formatPrice } from '@/lib/api';
import type { Category, Product } from '@/types/product';

const emptyForm = {
  nombre: '',
  precio: '',
  descripcion: '',
  imageUrl: '',
  CategoryId: '',
};

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/categories`),
      ]);
      setProducts(productsResponse.ok ? await productsResponse.json() : []);
      setCategories(categoriesResponse.ok ? await categoriesResponse.json() : []);
    } catch {
      setProducts([]);
      setMessage('No se pudo conectar con el backend. Verifica que este ejecutandose en el puerto 3001.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');

    const url = editingId ? `${API_URL}/products/${editingId}` : `${API_URL}/products`;
    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
      },
      body: JSON.stringify({
        nombre: form.nombre,
        precio: Number(form.precio),
        descripcion: form.descripcion,
        imageUrl: form.imageUrl,
        CategoryId: form.CategoryId ? Number(form.CategoryId) : null,
      }),
    });

    if (!response.ok) {
      setMessage('No se pudo guardar. Inicia sesion como ADMIN.');
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    setMessage(editingId ? 'Producto actualizado.' : 'Producto creado.');
    await loadData();
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      nombre: product.nombre,
      precio: String(product.precio),
      descripcion: product.descripcion,
      imageUrl: product.imageUrl || product.ImageUrl || '',
      CategoryId: product.CategoryId ? String(product.CategoryId) : '',
    });
  };

  const handleDelete = async (id: number) => {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });

    if (!response.ok) {
      setMessage('No se pudo eliminar. Inicia sesion como ADMIN.');
      return;
    }

    setMessage('Producto eliminado.');
    await loadData();
  };

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[400px_1fr]">
      <div>
        <h1 className="text-3xl font-bold text-slate-950">Administracion</h1>
        <p className="mt-2 text-slate-600">Gestiona productos, categorias e imagenes.</p>

        <form onSubmit={handleSubmit} className="mt-6 rounded-md border border-slate-200 bg-white p-5 shadow-sm">
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Nombre</span>
              <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Categoria</span>
              <select className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" value={form.CategoryId} onChange={(event) => setForm({ ...form, CategoryId: event.target.value })} required>
                <option value="">Seleccionar categoria</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.nombre}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Precio</span>
              <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" min="0" step="0.01" type="number" value={form.precio} onChange={(event) => setForm({ ...form, precio: event.target.value })} required />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Imagen URL</span>
              <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Descripcion</span>
              <textarea className="mt-1 min-h-28 w-full rounded-md border border-slate-300 px-3 py-2" value={form.descripcion} onChange={(event) => setForm({ ...form, descripcion: event.target.value })} required />
            </label>
          </div>

          <div className="mt-5 flex gap-3">
            <button className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">
              {editingId ? 'Actualizar' : 'Crear'}
            </button>
            {editingId && (
              <button className="rounded-md border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50" type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                Cancelar
              </button>
            )}
          </div>
          {message && <p className="mt-4 text-sm font-medium text-slate-600">{message}</p>}
        </form>
      </div>

      <div className="rounded-md border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-xl font-semibold text-slate-950">Productos</h2>
        </div>
        {loading ? (
          <p className="p-5 text-slate-600">Cargando productos...</p>
        ) : products.length === 0 ? (
          <p className="p-5 text-slate-600">No hay productos registrados.</p>
        ) : (
          <div className="divide-y divide-slate-200">
            {products.map((product) => (
              <div key={product.id} className="grid gap-4 p-5 md:grid-cols-[120px_1fr_auto]">
                <img alt={product.nombre} className="h-24 w-full rounded-md object-cover" src={product.imageUrl || product.ImageUrl || 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=80'} />
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">{product.Category?.nombre || 'Sin categoria'}</p>
                  <p className="mt-1 font-semibold text-slate-950">{product.nombre}</p>
                  <p className="mt-1 font-bold text-emerald-700">{formatPrice(product.precio)}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{product.descripcion}</p>
                </div>
                <div className="flex items-start gap-2">
                  <button className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" onClick={() => handleEdit(product)}>
                    Editar
                  </button>
                  <button className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700" onClick={() => handleDelete(product.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
