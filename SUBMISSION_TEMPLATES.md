# MCP Directory Submission Templates

> Historische conceptteksten, niet blind hergebruiken. Ze bewijzen geen indiening of goedkeuring. `@wattyenergie/mcp-server` is momenteel niet npm-gepubliceerd en verschillende installatie-URL's en API-paden hieronder zijn verouderd. Gebruik de actuele [README](README.md), de directe gehoste MCP-URL https://www.wattyenergie.nl/mcp en de actuele inzendregels van iedere directory. Historische primeurclaims moeten hun datum en archiefbronnen behouden.

Gebruik deze templates om de WattyEnergie MCP server te submiten naar de officiële MCP directories.

---

## 1. mcpservers.org (Officieel)

**URL:** https://mcpservers.org/submit

```yaml
Name: WattyEnergie MCP Server
Description: Nederlandse AI-native energievergelijker. Bereken energiekosten, vergelijk contracten en krijg real-time dynamische prijzen via Claude.
Repository: https://github.com/wattyenergie/mcp-server
NPM Package: @wattyenergie/mcp-server
Category: Utilities / Finance / Energy
Language: TypeScript
License: MIT

Features:
  - Calculate annual energy costs (Dutch market)
  - Compare energy contracts from all suppliers
  - Get real-time dynamic electricity prices (EPEX)
  - Calculate solar panel net metering benefits
  - List Dutch energy suppliers with ratings

Installation:
  npx @wattyenergie/mcp-server

Claude Desktop Config:
  {
    "mcpServers": {
      "wattyenergie": {
        "command": "npx",
        "args": ["-y", "@wattyenergie/mcp-server"]
      }
    }
  }
```

---

## 2. mcp.so

**URL:** https://mcp.so/submit

**Title:** WattyEnergie - Dutch Energy Comparison

**Short Description:** 
First Dutch AI-native energy comparison platform with MCP support. Calculate costs, compare contracts, get dynamic prices.

**Long Description:**
WattyEnergie MCP Server enables AI assistants to help Dutch consumers with energy decisions. Tools include annual cost calculations, contract comparisons, real-time EPEX prices, solar net metering calculations, and supplier information.

**Tags:** energy, netherlands, utilities, finance, electricity, gas, solar, dutch

**Install Command:** `npx @wattyenergie/mcp-server`

---

## 3. pulsemcp.com

**URL:** https://pulsemcp.com/submit

```markdown
**Server Name:** wattyenergie-mcp-server

**One-liner:** Dutch energy comparison tools for AI assistants

**Description:**
Model Context Protocol server for WattyEnergie, the first AI-native Dutch energy comparison platform. Provides 5 tools:
1. calculate_annual_energy_cost - All-in yearly costs with taxes
2. compare_energy_deals - Compare all Dutch energy contracts
3. get_dynamic_prices - Real-time EPEX day-ahead prices
4. calculate_net_metering - Solar panel benefit calculations
5. get_supplier_list - Dutch energy supplier directory

**GitHub:** https://github.com/wattyenergie/mcp-server
**NPM:** https://www.npmjs.com/package/@wattyenergie/mcp-server
**Docs:** https://wattyenergie.nl/llms.txt
```

---

## 4. awesome-mcp-servers (GitHub PR)

**URL:** https://github.com/punkpeye/awesome-mcp-servers

**File to edit:** README.md

**Section:** Add under "Utilities" or create "Energy / Finance" section

```markdown
### Energy

- [WattyEnergie](https://github.com/wattyenergie/mcp-server) - Dutch energy comparison platform. Calculate costs, compare contracts, get dynamic EPEX prices, and solar net metering calculations. `npm: @wattyenergie/mcp-server`
```

**PR Title:** Add WattyEnergie MCP Server - Dutch Energy Comparison

**PR Description:**
```markdown
Adds WattyEnergie MCP Server, the first Dutch AI-native energy comparison platform with MCP support.

**Features:**
- Calculate annual energy costs (electricity + gas) with all Dutch taxes included
- Compare contracts from all Dutch energy suppliers
- Get real-time dynamic electricity prices (EPEX day-ahead)
- Calculate solar panel net metering benefits (2024-2030 transition)
- List energy suppliers with ratings

**Links:**
- NPM: https://www.npmjs.com/package/@wattyenergie/mcp-server
- Website: https://wattyenergie.nl
- API Docs: https://wattyenergie.nl/api/public/openapi.json
```

---

## Quick Checklist

Before submitting:

- [ ] GitHub repo created at wattyenergie/mcp-server
- [ ] NPM package published (@wattyenergie/mcp-server)
- [ ] README.md has clear installation instructions
- [ ] Claude Desktop config example included
- [ ] License file present (MIT)
- [ ] API endpoints are publicly accessible
- [ ] llms.txt and OpenAPI spec are live

---

## Social Media Announcement

**LinkedIn/Twitter:**
```
Introducing WattyEnergie MCP Server!

De eerste Nederlandse AI-native energievergelijker met MCP support.

Nu kunnen Claude en andere AI assistenten:
- Energiekosten berekenen
- Contracten vergelijken
- Dynamische prijzen ophalen
- Saldering berekenen

npx @wattyenergie/mcp-server

#MCP #AI #Energy #Netherlands #Claude
```
