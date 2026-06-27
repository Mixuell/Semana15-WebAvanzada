const bcrypt = require('bcryptjs');
const { Category, Product, Role, User } = require('./models');

const categories = ['Tecnologia', 'Accesorios', 'Wearables', 'Audio'];

const products = [
  {
    nombre: 'Laptop Lenovo IdeaPad 3',
    precio: 2499.9,
    descripcion: 'Laptop para estudio y trabajo con procesador moderno.',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    category: 'Tecnologia',
  },
  {
    nombre: 'Mouse Logitech M185',
    precio: 59.9,
    descripcion: 'Mouse inalambrico compacto con receptor USB.',
    imageUrl: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80',
    category: 'Accesorios',
  },
  {
    nombre: 'Teclado Redragon Kumara',
    precio: 189.9,
    descripcion: 'Teclado mecanico compacto para productividad y juegos.',
    imageUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80',
    category: 'Accesorios',
  },
  {
    nombre: 'Monitor Samsung 24 pulgadas',
    precio: 699.9,
    descripcion: 'Monitor Full HD con diseno delgado.',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
    category: 'Tecnologia',
  },
  {
    nombre: 'Audifonos HyperX Cloud Stinger',
    precio: 229.9,
    descripcion: 'Audifonos con microfono para videollamadas y gaming.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Audio',
  },
  {
    nombre: 'Smartwatch Xiaomi Mi Band 9',
    precio: 199.9,
    descripcion: 'Pulsera inteligente con monitoreo de salud.',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    category: 'Wearables',
  },
];

const seedDatabase = async () => {
  const [customerRole] = await Role.findOrCreate({ where: { name: 'CUSTOMER' } });
  const [adminRole] = await Role.findOrCreate({ where: { name: 'ADMIN' } });

  await User.findOrCreate({
    where: { email: 'admin@marketplace.com' },
    defaults: {
      name: 'Administrador',
      password: await bcrypt.hash('Admin123', 10),
      RoleId: adminRole.id,
    },
  });

  await User.findOrCreate({
    where: { email: 'customer@marketplace.com' },
    defaults: {
      name: 'Cliente',
      password: await bcrypt.hash('Customer123', 10),
      RoleId: customerRole.id,
    },
  });

  const categoryMap = {};

  for (const nombre of categories) {
    const [category] = await Category.findOrCreate({ where: { nombre } });
    categoryMap[nombre] = category;
  }

  for (const product of products) {
    await Product.findOrCreate({
      where: { nombre: product.nombre },
      defaults: {
        precio: product.precio,
        descripcion: product.descripcion,
        imageUrl: product.imageUrl,
        CategoryId: categoryMap[product.category].id,
      },
    });
  }
};

module.exports = seedDatabase;
