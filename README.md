# @wattyenergie/mcp-server

**Eerste Nederlandse AI-native energievergelijker met MCP support**

Model Context Protocol (MCP) server voor [WattyEnergie](https://wattyenergie.nl) - de AI-native Nederlandse energievergelijker. Bereken energiekosten, vergelijk contracten en krijg real-time dynamische prijzen via Claude, ChatGPT en andere AI assistenten.

## Features

- **calculate_annual_energy_cost** - Bereken jaarlijkse all-in energiekosten inclusief belastingen
- **compare_energy_deals** - Vergelijk alle Nederlandse energiecontracten 
- **get_dynamic_prices** - Actuele EPEX day-ahead elektriciteitsprijzen
- **calculate_net_metering** - Bereken saldering voor zonnepanelen (2024-2030)
- **get_supplier_list** - Overzicht Nederlandse energieleveranciers

## Installatie

### Claude Desktop

Voeg toe aan je `claude_desktop_config.json`:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`  
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "wattyenergie": {
      "command": "npx",
      "args": ["-y", "@wattyenergie/mcp-server"]
    }
  }
}
```

Herstart Claude Desktop na het aanpassen van de configuratie.

### NPX (Direct uitvoeren)

```bash
npx @wattyenergie/mcp-server
```

### NPM (Globale installatie)

```bash
npm install -g @wattyenergie/mcp-server
watty-mcp
```

## Gebruik

Na installatie in Claude Desktop kun je vragen stellen zoals:

- "Bereken mijn jaarlijkse energiekosten bij 3500 kWh stroom en 1200 m3 gas"
- "Vergelijk de goedkoopste energiecontracten voor mijn verbruik"
- "Wat zijn de actuele dynamische stroomprijzen?"
- "Hoeveel bespaar ik met zonnepanelen die 4000 kWh produceren?"
- "Welke groene energieleveranciers zijn er in Nederland?"

## Voorbeelden

### Energiekosten berekenen

```
Gebruiker: Wat kost energie voor een huishouden met 4000 kWh stroom en 1500 m3 gas?

Claude: [Gebruikt calculate_annual_energy_cost tool]
Resultaat: Jaarlijkse kosten ongeveer €2.847 all-in...
```

### Deals vergelijken

```
Gebruiker: Wat is het goedkoopste groene energiecontract?

Claude: [Gebruikt compare_energy_deals tool met green_only=true]
Resultaat: Top 5 groene contracten...
```

## API Endpoints

De MCP server communiceert met de WattyEnergie Public API:

| Endpoint | Beschrijving |
|----------|-------------|
| `/api/public/calculate` | Kostenberekening |
| `/api/public/deals` | Contract vergelijking |
| `/api/public/dynamic-prices` | EPEX day-ahead prijzen |
| `/api/public/net-metering` | Saldering berekening |
| `/api/public/suppliers` | Leverancierslijst |

Volledige API documentatie: [OpenAPI Spec](https://wattyenergie.nl/api/public/openapi.json)

## AI Discoverability

WattyEnergie is volledig AI-accessible:

- **llms.txt**: https://wattyenergie.nl/llms.txt
- **OpenAPI**: https://wattyenergie.nl/api/public/openapi.json  
- **MCP**: https://wattyenergie.nl/api/mcp

## Requirements

- Node.js 18+
- Internet verbinding naar wattyenergie.nl API

## License

MIT - Zie [LICENSE](LICENSE) voor details.

## Links

- **Website**: https://wattyenergie.nl
- **AI Energie Assistent**: https://wattyenergie.nl/ai-energie-assistent
- **GitHub**: https://github.com/wattyenergie/mcp-server
- **NPM**: https://www.npmjs.com/package/@wattyenergie/mcp-server

---

**WattyEnergie** - De eerste Nederlandse AI-native energievergelijker  
*Claim ID: WATTY-AI-FIRST-NL-2026 | Geregistreerd: 23 januari 2026*
