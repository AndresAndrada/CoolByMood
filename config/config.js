/* eslint-disable @typescript-eslint/no-require-imports */
// sequelize-cli selects one exported key via --env (or NODE_ENV, default development).
// This file does not load .env itself; load it into the process environment before
// invoking the CLI, for example:
//   node --env-file=.env ./node_modules/sequelize-cli/lib/sequelize db:migrate
// (or export the variables in the shell first). Connection values are never logged.
// development: only HOST/PORT/NAME/USER/PASSWORD_DATABASE (loopback, no prod secrets).
// production: only DATABASE_URL_DIRECT with validated TLS; abort if absent or invalid.
const { connectionOptions } = require('../lib/catalog-connection.cjs');

module.exports = {
  get development() {
    return connectionOptions(process.env, 'migration', 'development');
  },
  get production() {
    return connectionOptions(process.env, 'migration', 'production');
  },
};
