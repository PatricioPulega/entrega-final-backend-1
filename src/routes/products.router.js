import { Router } from 'express';
import Product from '../models/product.model.js';

const productsRouter = Router();

productsRouter.get('/', async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    const data = await Product.paginate({}, { limit: parseInt(limit), page: parseInt(page) });
    const products = data.docs;
    delete data.docs;

    res.status(200).json({ status: 'success', payload: products, ...data });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al recuperar los productos' });
  }
});

productsRouter.get('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await Product.findById(pid);
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json({ message: 'Producto encontrado', product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

productsRouter.post('/', async (req, res) => {
  try {
    console.log('BODY RECIBIDO:', req.body); 
    const { title, description, code, price, stock, category, thumbnail } = req.body;
    const product = new Product({ title, description, code, price, stock, category, thumbnail });
    await product.save();
    res.status(201).json({ status: 'success', payload: product });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al agregar un producto' });
  }
});


productsRouter.put('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const updates = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(pid, updates, { new: true, runValidators: true });
    if (!updatedProduct) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    res.status(200).json({ message: 'success', payload: updatedProduct });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al actualizar un producto' });
  }
});


productsRouter.delete('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(pid);
    if (!deletedProduct) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    res.status(200).json({ status: 'success', payload: deletedProduct });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error al eliminar un producto' });
  }
});

export default productsRouter;
