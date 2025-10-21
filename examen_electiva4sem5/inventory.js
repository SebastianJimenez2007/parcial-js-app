// inventory.js
// Módulo para gestionar el inventario de una tienda

// Estructura de producto:
// { code: string, name: string, price: number, stock: number, status: string }

const inventory = [];

function findByCode(code) {
  return inventory.find(p => p.code === code);
}

function validateProductData(product) {
  if (!product || typeof product !== 'object') return {ok:false, msg:'Producto inválido'};
  const { code, name, price, stock } = product;
  if (!code || typeof code !== 'string' || !code.trim()) return {ok:false, msg:'Código inválido'};
  if (!name || typeof name !== 'string' || !name.trim()) return {ok:false, msg:'Nombre inválido'};
  if (typeof price !== 'number' || Number.isNaN(price) || price <= 0) return {ok:false, msg:'Precio debe ser número positivo'};
  if (!Number.isInteger(stock) || stock < 0) return {ok:false, msg:'Stock debe ser entero no negativo'};
  if (findByCode(code)) return {ok:false, msg:'Código ya existe'};
  return {ok:true};
}

function addProduct(product) {
  const v = validateProductData(product);
  if (!v.ok) return {ok:false, error: v.msg};
  const p = {
    code: product.code.trim(),
    name: product.name.trim(),
    price: Number(product.price),
    stock: Number(product.stock),
    status: product.stock > 0 ? 'Disponible' : 'Agotado'
  };
  inventory.push(p);
  return {ok:true, product: p};
}

function updateStock(code, newStock) {
  if (!code || typeof code !== 'string') return {ok:false, error:'Código inválido'};
  if (!Number.isInteger(newStock) || newStock < 0) return {ok:false, error:'Stock debe ser entero no negativo'};
  const p = findByCode(code);
  if (!p) return {ok:false, error:'Producto no encontrado'};
  p.stock = newStock;
  p.status = newStock > 0 ? 'Disponible' : 'Agotado';
  return {ok:true, product: p};
}

function listProducts() {
  // return a shallow copy sorted by name (case-insensitive)
  return inventory.slice().sort((a,b)=> a.name.localeCompare(b.name, undefined, {sensitivity:'base'}));
}

function clearInventory() { inventory.length = 0; }

module.exports = {
  addProduct,
  updateStock,
  listProducts,
  inventory,
  clearInventory
};
