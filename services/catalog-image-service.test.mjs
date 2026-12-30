import test from 'node:test';
import assert from 'node:assert/strict';
import sequelizePackage from 'sequelize';
import { defineCatalog } from '../models/catalog.cjs';
import { uploadCatalogImage, saveCatalogImage } from './catalog-image-service.ts';

// No pg driver: even an accidental connection cannot reach PostgreSQL.
const db = new sequelizePackage.Sequelize('fixture', 'fixture', 'fixture', { dialect: 'postgres', dialectModule: {}, logging: false });
const { Product } = defineCatalog(db);

test('FR-14 sends exact folder options and persists each literal secure_url', async () => {
  const source = 'assets/coolbymood.png';
  const responses = [
    { secure_url: 'https://res.example.test/a1b2c3/upload-one.png', public_id: 'a1b2c3/upload-one' },
    { secure_url: 'https://cdn.example.test/d4e5f6/upload-two.png', public_id: 'd4e5f6/upload-two' },
  ];
  const calls = [];
  const upload = async (asset, options) => {
    calls.push({ asset, options: { ...options }, keys: Object.keys(options) });
    return responses[calls.length - 1];
  };

  const product = Product.build({
    slug: 'remera-oversize-estampada', name: 'Remera oversize estampada', categoryId: 1,
    img: null, shortDescription: 'Algodón pesado.', price: 18900, priceQuantity: 18900,
  });
  const saves = [];
  product.save = async options => {
    saves.push({ img: product.img, fields: options?.fields });
    return product;
  };

  const persisted = [];
  for (let index = 0; index < 2; index += 1) {
    persisted.push(await saveCatalogImage(product, source, upload));
  }

  assert.equal(calls.length, 2);
  for (const call of calls) {
    assert.equal(call.asset, source);
    assert.deepEqual(call.options, { folder: 'coolbymood' });
    assert.deepEqual(call.keys, ['folder']);
  }
  assert.notEqual(responses[0].secure_url, responses[1].secure_url);

  for (let index = 0; index < 2; index += 1) {
    const returnedUrl = responses[index].secure_url;
    assert.ok(returnedUrl.startsWith('https://'));
    assert.ok(!returnedUrl.includes('coolbymood'));
    assert.equal(persisted[index], returnedUrl);
    assert.equal(saves[index].img, returnedUrl);
    assert.deepEqual(saves[index].fields, ['img']);
    assert.notEqual(persisted[index], source);
    assert.notEqual(persisted[index], `https://res.cloudinary.com/coolbymood/${source}`);
    assert.ok(!persisted[index].includes('assets/coolbymood.png'));
  }
  assert.equal(product.img, responses[1].secure_url);
});

test('FR-14 rejects uploads without a valid HTTPS secure_url', async () => {
  await assert.rejects(uploadCatalogImage('assets/coolbymood.png', async () => ({})));
  await assert.rejects(uploadCatalogImage('assets/coolbymood.png', async () => ({ secure_url: 'http://res.example.test/a.png' })));
  await assert.rejects(uploadCatalogImage('assets/coolbymood.png', async () => ({ secure_url: 'assets/coolbymood.png' })));
});
