#!/usr/bin/env node

/**
 * WattyEnergie MCP Server CLI
 * 
 * This is the entry point for running the MCP server from Claude Desktop
 * or other MCP-compatible clients.
 * 
 * Usage:
 *   npm install
 *   npm run build
 *   node bin/watty-mcp.js
 *   
 * Or add to claude_desktop_config.json:
 *   {
 *     "mcpServers": {
 *       "wattyenergie": {
 *         "command": "node",
 *         "args": ["/absolute/path/to/WattyMPC-Server-/bin/watty-mcp.js"]
 *       }
 *     }
 *   }
 */

import { existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const distPath = join(__dirname, '..', 'dist', 'index.js');

if (!existsSync(distPath)) {
  console.error('[WattyEnergie MCP] Error: dist/index.js not found.');
  console.error('[WattyEnergie MCP] Run "npm install" and "npm run build" in the source checkout first.');
  process.exit(1);
}

const { startServer } = await import('../dist/index.js');

console.error('[WattyEnergie MCP] Starting server...');
startServer().catch((error) => {
  console.error('[WattyEnergie MCP] Failed to start:', error);
  process.exit(1);
});
