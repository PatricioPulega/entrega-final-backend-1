import { Router } from 'express';
import Product from '../models/product.model.js';
import Cart from '../models/cart.model.js';

const viewsRouter = Router();

viewsRouter.get('/', async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    const data = await Product.paginate({}, {
      limit: parseInt(limit),
      page: parseInt(page),
      lean: true
    });

    const products = data.docs;
    delete data.docs;

    const cart = await Cart.create({});

    res.render('index', {
      layout: 'main',
      title: 'Productos',
      products,
      cartId: cart._id,
      isCartView: false,
      pagination: {
        page: data.page,
        totalPages: data.totalPages,
        hasPrevPage: data.hasPrevPage,
        hasNextPage: data.hasNextPage,
        prevPage: data.prevPage,
        nextPage: data.nextPage,
        limit: data.limit
      }
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


viewsRouter.get('/products/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await Product.findById(pid).lean();

    if (!product) {
      return res.status(404).send('Producto no encontrado');
    }

    const cartId = req.query.cartId || null;

    res.render('productDetails', {
      layout: 'main',
      title: 'Detalle de producto',
      product,
      cartId,
      isCartView: false
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


viewsRouter.get('/carts/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await Cart.findById(cid).populate('products.product').lean();

    if (!cart) {
      return res.status(404).send('Carrito no encontrado');
    }
    
    const subtotal = cart.products.reduce((acc, item) => {
      const price = item.product?.price || 0;
      return acc + price * item.quantity;
    }, 0);

    res.render('cartView', {
      layout: 'main',
      title: 'Carrito',
      cart,
      cartId: cart._id,
      isCartView: true,
      subtotal

    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

export default viewsRouter;
