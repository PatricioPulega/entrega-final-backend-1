# 🛒 Proyecto Backend: E-commerce con Express, MongoDB y Handlebars

Este proyecto es una aplicación backend para un sistema de e-commerce, desarrollada como parte de la **Entrega final** del curso de Backend. Permite gestionar productos, carritos de compras y vistas dinámicas utilizando Handlebars.

---

## 🚀 Tecnologías utilizadas

- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **Handlebars** como motor de plantillas
- **ES Modules** (`type: module`)
- **Nodemon** para desarrollo
- **Postman** para pruebas de endpoints

---

## 📁 Estructura del proyecto


📦src ┣ 📂controllers ┣ 📂models ┣ 📂public ┃ ┗ 📂img ┣ 📂routes ┣ 📂views ┃ ┣ 📂layouts ┃ ┗ 📂partials ┣ 📜app.js 📜package.json

---

## 📦 Funcionalidades principales

### 🧾 Productos

- Crear productos vía API (`POST /api/products`)
- Listar productos paginados en la vista principal (`GET /`)
- Ver detalle de producto (`GET /products/:pid`)
- Carga de imágenes locales desde `/public/img`

### 🛒 Carrito

- Crear carrito automáticamente al ingresar a la vista principal
- Agregar productos al carrito desde la vista principal o detalle
- Ver contenido del carrito (`GET /carts/:cid`)
- Eliminar productos del carrito
- Vaciar carrito completo
- Cálculo automático del **subtotal total del carrito**

---

## 📷 Imágenes

Las imágenes de los productos se almacenan localmente en la carpeta:


src/public/img/

El campo `thumbnail` de cada producto debe contener la ruta relativa, por ejemplo:

```json
"thumbnail": "/img/teclado.jpg"



🧪 Pruebas con Postman
Crear producto
POST /api/products
Content-Type: application/json


{
  "title": "Teclado Mecánico RGB",
  "description": "Teclado compacto con retroiluminación RGB ideal para gaming.",
  "price": 60522.95,
  "thumbnail": "/img/teclado.jpg",
  "code": "TEC-RGB-001",
  "stock": 25
}


Agregar producto al carrito
POST /api/carts/:cid/product/:pid
Content-Type: application/json


{
  "quantity": 1
}



🧠 Consideraciones técnicas
- Se utiliza lean() en las consultas para optimizar el renderizado en Handlebars
- Se mantiene el cartId entre vistas mediante query string
- La lógica del subtotal está encapsulada en el backend, no en la vista
- Se utiliza populate() para acceder a los datos de los productos en el carrito

📌 Cómo ejecutar el proyecto
- Clonar el repositorio
- Instalar dependencias:
npm install


- Crear archivo .env con tu URI de MongoDB:
MONGO_URI=mongodb://localhost:27017/ecommerce


- Ejecutar en modo desarrollo:
npm run dev



✨ Autor
Patricio Pulega
Entrega final — Curso de Backend
