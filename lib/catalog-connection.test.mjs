import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { connectionOptions } from './catalog-connection.cjs';

const require = createRequire(import.meta.url);
const configPath = require.resolve('../config/config.js');

const localEnv = {
  HOST_DATABASE: '127.0.0.1', PORT_DATABASE: '5432', NAME_DATABASE: 'local_db',
  USER_DATABASE: 'local_user', PASSWORD_DATABASE: 'local_password',
};
const prodEnv = {
  DATABASE_URL_POOLED: 'postgres://pool:poolsecret@pool.invalid/pool_db',
  DATABASE_URL_DIRECT: 'postgres://direct:directsecret@direct.invalid/direct_db',
};

test('CLI production uses only DATABASE_URL_DIRECT with validated TLS or aborts', () => {
  const options = connectionOptions(prodEnv, 'migration', 'production');
  assert.equal(options.host, 'direct.invalid');
  assert.equal(options.database, 'direct_db');
  assert.equal(options.pool.max, 2);
  assert.deepEqual(options.dialectOptions.ssl, { require: true, rejectUnauthorized: true, servername: 'direct.invalid' });

  // Never falls back to local variables or the pooled URL.
  assert.throws(() => connectionOptions(localEnv, 'migration', 'production'));
  assert.throws(() => connectionOptions({ ...localEnv, DATABASE_URL_POOLED: prodEnv.DATABASE_URL_POOLED }, 'migration', 'production'));
  assert.throws(() => connectionOptions({ ...prodEnv, DATABASE_URL_DIRECT: undefined }, 'migration', 'production'));
  assert.throws(() => connectionOptions({ ...prodEnv, DATABASE_URL_DIRECT: prodEnv.DATABASE_URL_DIRECT + '?sslmode=disable' }, 'migration', 'production'));
  assert.throws(() => connectionOptions({ ...prodEnv, DATABASE_URL_DIRECT: 'postgres://direct:directsecret@direct.invalid/direct_db?ssl=true' }, 'migration', 'production'));
  assert.throws(() => connectionOptions({ ...prodEnv, DATABASE_URL_DIRECT: 'mysql://direct:directsecret@direct.invalid/direct_db' }, 'migration', 'production'));
  assert.throws(() => connectionOptions({ ...prodEnv, DATABASE_URL_DIRECT: 'postgres://direct:directsecret@direct.invalid' }, 'migration', 'production'));

  // verify-full is accepted; TLS is still enforced with hostname validation.
  const verifyFull = connectionOptions({ DATABASE_URL_DIRECT: prodEnv.DATABASE_URL_DIRECT + '?sslmode=verify-full' }, 'migration', 'production');
  assert.deepEqual(verifyFull.dialectOptions.ssl, { require: true, rejectUnauthorized: true, servername: 'direct.invalid' });
});

test('CLI development uses only the five local variables and ignores production secrets', () => {
  const options = connectionOptions({ ...prodEnv, ...localEnv }, 'migration', 'development');
  assert.equal(options.host, '127.0.0.1');
  assert.equal(options.database, 'local_db');
  assert.equal(options.dialectOptions, undefined);

  assert.throws(() => connectionOptions(prodEnv, 'migration', 'development'));
  assert.throws(() => connectionOptions({ ...localEnv, HOST_DATABASE: 'remote.invalid' }, 'migration', 'development'));
  assert.throws(() => connectionOptions({ ...localEnv, PORT_DATABASE: 'abc' }, 'migration', 'development'));
  assert.throws(() => connectionOptions({ ...localEnv, NAME_DATABASE: '' }, 'migration', 'development'));
  assert.throws(() => connectionOptions(localEnv, 'migration', 'test'));
  assert.throws(() => connectionOptions(localEnv, 'migration'));
});

test('config/config.js selects development or production lazily without connecting', () => {
  const keys = ['HOST_DATABASE', 'PORT_DATABASE', 'NAME_DATABASE', 'USER_DATABASE', 'PASSWORD_DATABASE',
    'DATABASE_URL_POOLED', 'DATABASE_URL_DIRECT'];
  const saved = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  const setEnv = values => {
    for (const key of keys) {
      if (values[key] === undefined) delete process.env[key];
      else process.env[key] = values[key];
    }
  };
  try {
    delete require.cache[configPath];
    const config = require(configPath);
    assert.deepEqual(Object.keys(config).sort(), ['development', 'production']);

    setEnv({ ...prodEnv, ...localEnv });
    assert.equal(config.development.host, '127.0.0.1');
    assert.equal(config.production.host, 'direct.invalid');

    setEnv(localEnv);
    assert.equal(config.development.host, '127.0.0.1');
    assert.throws(() => config.production);

    setEnv(prodEnv);
    assert.equal(config.production.host, 'direct.invalid');
    assert.throws(() => config.development);
  } finally {
    setEnv(saved);
  }
});
