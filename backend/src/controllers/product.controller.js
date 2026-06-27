const { Category, Product } = require('../models');

const getProducts = async (req, res) => {
  try {
    const where = req.query.categoryId ? { CategoryId: req.query.categoryId } : {};
    const products = await Product.findAll({
      where,
      include: Category,
      order: [['id', 'ASC']],
    });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: 'Error al listar productos', error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: Category });

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: 'Error al obtener el producto', error: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, imageUrl, CategoryId } = req.body;
    const product = await Product.create({ nombre, precio, descripcion, imageUrl, CategoryId });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(400).json({ message: 'Error al crear el producto', error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    const { nombre, precio, descripcion, imageUrl, CategoryId } = req.body;
    await product.update({ nombre, precio, descripcion, imageUrl, CategoryId });

    return res.json(product);
  } catch (error) {
    return res.status(400).json({ message: 'Error al actualizar el producto', error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    await product.destroy();

    return res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar el producto', error: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
