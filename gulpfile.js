const { series } = require('gulp');
const browserSync = require('browser-sync');
const nodemon = require('nodemon');

function startServer(cb) {
  let started = false;
  nodemon({
    script: './bin/www'
  })
    .on('start', function () {
      // fires again on every restart, but gulp only accepts one completion
      if (!started) {
        started = true;
        cb();
      }
    })
    .on('quit', function () {
      process.exit();
    });
}

function startBrowserSync(cb) {
  browserSync.init({
    proxy: 'http://localhost:3000',
    files: ['**/*.*'],
    ignore: ['node_modules'],
    browser: 'google chrome',
    port: 3001
  }, cb);
}

exports.nodemon = startServer;
exports.default = series(startServer, startBrowserSync);
