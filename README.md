# Print3DCostCalc

Calculate exact 3D print filament, kWh power, failure buffer, and Etsy/B2B margin while matching your part volume to 2026 CoreXY and bedslinger printers.

**Live Web App:** [https://print3dcostcalc.com/](https://print3dcostcalc.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://print3dcostcalc.com/mcp` (server card: `https://print3dcostcalc.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://print3dcostcalc.com/
