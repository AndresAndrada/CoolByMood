// No dotenv or connection on import. CLI and runtime select their own endpoint.
function baseOptions() {
  return { dialect: 'postgres', logging: false, pool: { min: 0, max: 2 } };
}

// Cloud/production URLs: require TLS with certificate and hostname validation.
// Never forward URL options that can override TLS, hostname or transport.
function directUrlOptions(env, key) {
  try {
    const url = new URL(env[key]);
    if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname || !url.username || !url.password || url.pathname.length < 2 || url.hash) throw new Error();
    for (const [name, value] of url.searchParams) {
      if (name !== 'sslmode' || !['require', 'verify-full'].includes(value)) throw new Error();
    }
    const port = Number(url.port || 5432);
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error();
    return { ...baseOptions(), host: url.hostname, port, database: decodeURIComponent(url.pathname.slice(1)),
      username: decodeURIComponent(url.username), password: decodeURIComponent(url.password),
      dialectOptions: { ssl: { require: true, rejectUnauthorized: true, servername: url.hostname } } };
  } catch { throw new Error(`Missing or invalid ${key}`); }
}

// Development uses only the five local loopback variables. Production URL
// variables are never read on this path.
function localOptions(env) {
  const { HOST_DATABASE: host, PORT_DATABASE: rawPort, NAME_DATABASE: database,
    USER_DATABASE: username, PASSWORD_DATABASE: password } = env;
  const port = Number(rawPort);
  if (!['localhost', '127.0.0.1', '::1'].includes(host) || !/^\d+$/.test(rawPort ?? '') || port < 1 || port > 65535 || !database || !username || !password) {
    throw new Error('Invalid local PostgreSQL configuration');
  }
  return { ...baseOptions(), host, port, database, username, password };
}

// purpose='runtime' -> pooled endpoint in cloud/production, local otherwise.
// purpose='migration' -> explicit CLI environment: 'production' uses only
// DATABASE_URL_DIRECT with validated TLS; 'development' uses only local vars.
/** @returns {import('sequelize').Options} */
function connectionOptions(env, purpose, environment) {
  if (purpose === 'runtime') {
    const cloud = env.VERCEL === '1' || Boolean(env.VERCEL_ENV) || env.NODE_ENV === 'production';
    return cloud ? directUrlOptions(env, 'DATABASE_URL_POOLED') : localOptions(env);
  }
  if (purpose === 'migration') {
    if (environment === 'production') return directUrlOptions(env, 'DATABASE_URL_DIRECT');
    if (environment === 'development') return localOptions(env);
    throw new Error('Unsupported CLI environment');
  }
  throw new Error('Invalid connection purpose');
}

const runtimeKey = Symbol.for('coolbymood.catalog.sequelize');
function runtimeInstance(runtime, create) {
  return runtime[runtimeKey] ??= create();
}

module.exports = { connectionOptions, runtimeInstance };
