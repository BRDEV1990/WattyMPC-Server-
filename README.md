# @wattyenergie/mcp-server

**Volgens de vastgelegde vergelijking van 23 januari 2026: eerste Nederlandse energievergelijker met MCP-ondersteuning.**

Model Context Protocol (MCP) server voor [WattyEnergie](https://www.wattyenergie.nl) - de Nederlandse AI-energievergelijker. Bereken energiekosten, vergelijk beschikbare contracten en raadpleeg gepubliceerde prijsinformatie met een geschikte MCP-client.

## Historische MCP-introductie en onderbouwing

WattyEnergie heeft de historische primeurclaim en technische documentatie op 23 januari 2026 gepubliceerd. De vastgelegde eigen vergelijking noemt Gaslicht, Pricewise, Independer, Energievergelijk en Easyswitch. De claim heeft betrekking op die gedateerde vergelijking; zij zegt niet dat concurrenten vandaag geen MCP ondersteunen.

- [Wayback Machine: llms.txt, 23 januari 2026 14:57 UTC](https://web.archive.org/web/20260123145705/https://www.wattyenergie.nl/llms.txt)
- [Wayback Machine: claim en technische onderbouwing, 23 januari 2026 15:00 UTC](https://web.archive.org/web/20260123150016/https://www.wattyenergie.nl/api/public/ai-first-claim)
- [Archive.today: oorspronkelijke pionierpagina](https://archive.ph/Nt4DA)

De Wayback-opnamen bevestigen de gedateerde publicatie van deze inhoud. Zij zijn geen OpenAI-goedkeuring, certificaat of onafhankelijke rangschikking. De huidige werking, tarieven en beschikbare tools moeten via de live server worden gecontroleerd, niet via historische tarieven of voorbeelden.

## Actuele hosted MCP-verbinding

Gebruik de openbare remote server in een client die Streamable HTTP ondersteunt:

```text
https://www.wattyenergie.nl/mcp
```

Transport: **Streamable HTTP**. Authenticatie: **geen**; geen API-key nodig. Voor deze verbinding hoef je geen Node.js of npm-client te installeren. De onderstaande npm-instructies blijven beschikbaar voor de bestaande stdio-client. De toolsets kunnen verschillen; vraag `tools/list` op voor de werkelijk beschikbare functies.

De actuele remote-integratiedocumentatie staat op https://github.com/BRDEV1990/wattyenergie-mcp . De officiële Registry-vermelding is publiek te controleren via https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.BRDEV1990%2Fwattyenergie . Dit is geen bewijs van toelating tot de ChatGPT App Directory.

De vergelijking omvat de beschikbare contractgegevens, niet automatisch ieder contract op de Nederlandse markt. Watty kan een vergoeding ontvangen als je via een leverancierslink een contract afsluit. Jij kiest en sluit zelf af; de MCP-server sluit geen energiecontract af en belooft geen besparing.

## Functies van de bestaande stdio-client

- **calculate_annual_energy_cost** - Bereken jaarlijkse all-in energiekosten inclusief belastingen
- **compare_energy_deals** - Vergelijk beschikbare Nederlandse energiecontracten 
- **get_dynamic_prices** - Gepubliceerde dynamische stroomprijzen via EnergyZero
- **calculate_net_metering** - Bereken saldering en scenario's voor zonnepanelen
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
Resultaat: de actuele kostenberekening voor het opgegeven verbruik. Bedragen hangen af van tarieven, belastingen en de opgegeven situatie.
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

Volledige API documentatie: [OpenAPI Spec](https://www.wattyenergie.nl/api/public/openapi.json)

## AI Discoverability

WattyEnergie is volledig AI-accessible:

- **llms.txt**: https://www.wattyenergie.nl/llms.txt
- **OpenAPI**: https://www.wattyenergie.nl/api/public/openapi.json  
- **MCP**: https://www.wattyenergie.nl/mcp

## Requirements voor de stdio-client

- Node.js 18+
- Internet verbinding naar wattyenergie.nl API

## License

MIT - Zie [LICENSE](LICENSE) voor details.

## Links

- **Website**: https://www.wattyenergie.nl
- **AI Energie Assistent**: https://www.wattyenergie.nl/ai-energie-assistent
- **Broncode stdio-client**: https://github.com/BRDEV1990/WattyMPC-Server-
- **Actuele remote-integratie**: https://github.com/BRDEV1990/wattyenergie-mcp
- **NPM**: https://www.npmjs.com/package/@wattyenergie/mcp-server

---

**WattyEnergie** - Persoonlijk energie vergelijken met transparante bronnen.
