# ErenFlix Stremio Addon

This is a simple Stremio addon that shows custom ErenFlix status tiles (User, Plan, Expiry, VPN, Powered by ErenFlix).

## Local development

```bash
npm install
npm start
```

Then in Stremio, install the addon via:

```
http://localhost:7000/manifest.json
```

## Deploying

Host this Node.js app (on Render, Railway, etc.). Use the public URL's `/manifest.json` in Stremio's "Install via URL".
