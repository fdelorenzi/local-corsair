# Local Corsair

> ⚠️ **Alpha Version** - This is a pet project and should not be used in production.

A lightweight CORS proxy for local development and testing. Solve CORS issues when developing your frontend locally while connecting to remote backend APIs.

## Features

- **Zero Configuration** - Works out of the box with sensible defaults
- **Flexible Configuration** - Environment variables for easy customization
- **Simple & Effective** - Built with Express and battle-tested middleware
- **Lightweight** - Minimal dependencies, fast startup
- **CORS Compliant** - Handles preflight requests and all standard headers
- **Path Rewriting** - Automatic API path transformation

## Installation

```bash
npm install
```

## Quick Start

Start the proxy with default settings:

```bash
npm start
```

The proxy will start on `http://localhost:8080` and forward requests to `https://example.com` by default.

## Configuration

Configure the proxy using environment variables:

### `TARGET` (default: `https://example.com`)

The backend API URL to proxy requests to.

```bash
TARGET=https://api.example.com npm start
```

### `PORT` (default: `8080`)

The local port to run the proxy server on.

```bash
PORT=3001 npm start
```

### Combined Example

```bash
TARGET=https://staging.api.example.com PORT=3001 npm start
```

## Usage Examples

### Basic Frontend Integration

Update your frontend API configuration to point to the proxy:

```javascript
// Instead of:
const API_URL = 'https://api.example.com';

// Use:
const API_URL = 'http://localhost:8080';
```

### Fetch API Example

```javascript
// Your frontend makes requests to the proxy
fetch('http://localhost:8080/api/users')
  .then(response => response.json())
  .then(data => console.log(data));

// The proxy forwards to: https://api.example.com/users
```

### Axios Example

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080'
});

// Request to /api/users gets proxied to https://api.example.com/users
api.get('/api/users').then(response => console.log(response.data));
```

## How It Works

1. **CORS Headers**: The proxy adds permissive CORS headers to all responses:
   - `Access-Control-Allow-Origin: *`
   - `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
   - `Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With`

2. **Path Rewriting**: Requests to `/api/*` are rewritten to remove the `/api` prefix:
   - `http://localhost:8080/api/users` → `https://api.example.com/users`

3. **Origin Change**: The proxy changes the request origin to match the target server, preventing CORS issues on the backend.

4. **Preflight Handling**: Automatically handles OPTIONS requests for CORS preflight checks.

## Common Use Cases

### Local Development with Remote API

Run your frontend dev server on one port and this proxy on another:

```bash
# Terminal 1: Start your frontend dev server
npm run dev  # runs on http://localhost:5173

# Terminal 2: Start the CORS proxy
npm start    # runs on http://localhost:8080
```

### Testing with Different Environments

Switch between development, staging, and production APIs:

```bash
# Development
TARGET=https://api.dev.example.com npm start

# Staging
TARGET=https://api.staging.example.com npm start

# Production (testing only!)
TARGET=https://api.example.com npm start
```

### Multiple Backend Services

Run multiple proxy instances for different services:

```bash
# API Proxy
TARGET=https://api.example.com PORT=8080 npm start

# Auth Proxy
TARGET=https://auth.example.com PORT=8081 npm start
```

## Security Considerations

**⚠️ This proxy is designed for internal development use only.**

- Uses permissive CORS headers (`*`)
- No authentication or rate limiting
- No request validation or sanitization
- Intended for trusted local development environments only

## Troubleshooting

### Port Already in Use

```bash
Error: listen EADDRINUSE: address already in use :::8080
```

**Solution**: Use a different port:

```bash
PORT=3001 npm start
```

### Connection Refused

```bash
Error: connect ECONNREFUSED
```

**Solution**: Verify the TARGET URL is correct and accessible:

```bash
curl https://api.example.com/health
```

### CORS Issues Persist

Ensure your frontend is making requests to the proxy URL (`http://localhost:8080`), not directly to the backend API.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

[fdelorenzi](https://github.com/fdelorenzi)

## Contributing

Issues and pull requests are welcome! Please ensure your code follows the existing style and includes appropriate tests.