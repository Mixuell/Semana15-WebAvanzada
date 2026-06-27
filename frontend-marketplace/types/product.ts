export type Category = {
  id: number;
  nombre: string;
};

export type Product = {
  id: number;
  nombre: string;
  precio: string | number;
  descripcion: string;
  imageUrl?: string | null;
  ImageUrl?: string | null;
  CategoryId?: number | null;
  Category?: Category;
  createdAt?: string;
  updatedAt?: string;
};
