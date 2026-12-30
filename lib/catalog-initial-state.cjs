// Frozen source snapshot for the initial seed, not a runtime catalog cache.
const categories = [
  ['textiles', 'Textiles'], ['bebidas-y-objetos', 'Bebidas y objetos'],
  ['papeleria-y-planners', 'Papelería y planners'], ['stickers', 'Stickers'],
].map(([slug, name]) => ({ slug, name, min_quantity: null, quantity_pricing_active: false }));

function initializePrices(product) {
  return Object.hasOwn(product, 'price_quantity') ? product : { ...product, price_quantity: product.price };
}

const products = [
  ['textiles', 'remera-oversize-estampada', 'Remera oversize estampada', 'Algodón pesado con tu estampa favorita.', 18900, 5],
  ['textiles', 'buzo-canguro-personalizado', 'Buzo canguro personalizado', 'Abrigo cómodo con diseño a elección.', 32500, null],
  ['bebidas-y-objetos', 'botella-termica-con-nombre', 'Botella térmica con nombre', 'Mantiene el frío y lleva tu nombre.', 15400, null],
  ['bebidas-y-objetos', 'taza-ceramica-ilustrada', 'Taza de cerámica ilustrada', 'Ilustración original para el mate de la mañana.', 9800, 5, 6900, 6900],
  ['papeleria-y-planners', 'planner-semanal-a5', 'Planner semanal A5', 'Hojas suaves para organizar la semana.', 7600, 5, 6900, 6900],
  ['stickers', 'stickers-troquelados-x12', 'Stickers troquelados x12', 'Doce calcos resistentes, listos para pegar.', 3200, null],
].map(([category, slug, name, short_description, price, stock, promo_price = null, price_quantity]) => ({
  category, slug, name, short_description, price, stock, promo_price, img: null,
  ...(price_quantity === undefined ? {} : { price_quantity }),
}));
const variants = [
  ...['remera-oversize-estampada', 'buzo-canguro-personalizado'].flatMap(product =>
    ['S', 'M', 'L', 'XL'].map(label => ({ product, key: `size-${label.toLowerCase()}`, label,
      stock: product === 'remera-oversize-estampada' && label === 'M' ? 3 : null }))),
  ...['12', '17'].map(size => ({ product: 'botella-termica-con-nombre', key: `capacity-${size}oz`, label: `${size} oz`, stock: null })),
];
module.exports = { categories, products, variants, initializePrices };
