// proxy.js
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const TARGET = process.env.TARGET || 'https://example.com';
const PORT = process.env.PORT || 8080;

const app = express();

// add CORS headers for browser testing
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');               // permissive for testing
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// proxy all /api requests to target (preserves path)
app.use('/', createProxyMiddleware({
  target: TARGET,
  changeOrigin: true,
  pathRewrite: { '^/api': '' }, // /api/foo => /foo on target
  onProxyRes(proxyRes) {
    // remove or change CORS headers from target if present
    delete proxyRes.headers['access-control-allow-origin'];
  },
}));

app.listen(PORT, () => console.log(`Proxy listening http://localhost:${PORT} -> ${TARGET}`));

