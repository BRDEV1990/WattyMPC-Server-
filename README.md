# wattyenergie-mcp-server

Lokale stdio-compatibiliteitsclient voor de publieke WattyEnergie API. Dit is een apart pakket met vijf historische toolnamen, niet de volledige remote MCP-server.

## Aanbevolen: remote MCP

Gebruik in een client die Streamable HTTP ondersteunt:

`https://www.wattyenergie.nl/mcp`

Daarvoor is geen npm-installatie nodig. De actuele tools en serverversie staan op https://www.wattyenergie.nl/.well-known/mcp.json. Installatie en accountmogelijkheden verschillen per AI-client. Bevestig altijd zelf de normale installatie- en tooltoestemmingen.

## Lokale client

De echte pakketnaam is **wattyenergie-mcp-server**, zonder npm-scope.

```sh
npx wattyenergie-mcp-server@1.0.1
```

Voor clients met een stdio-configuratie:

```json
{
  "mcpServers": {
    "wattyenergie": {
      "command": "npx",
      "args": ["-y", "wattyenergie-mcp-server@1.0.1"]
    }
  }
}
```

Versie 1.0.1 herstelt verouderde API-routes uit 1.0.0, controleert invoer en gebruikt de canonieke www-host. Een pakketversie is pas beschikbaar nadat de npm-registry haar publicatie bevestigt.

## Vijf bestaande tools

| Tool | API-verzoek | Benodigde invoer |
| --- | --- | --- |
| calculate_annual_energy_cost | POST /api/public/calculate-annual-cost | electricity_kwh, gas_m3 |
| compare_energy_deals | POST /api/public/compare-deals | electricity_kwh, gas_m3; optioneel contract_type, green_only, limit |
| get_dynamic_prices | GET /api/public/dynamic-prices | Geen |
| calculate_net_metering | POST /api/public/net-metering-calculator | solar_production_kwh, electricity_consumption_kwh |
| get_supplier_list | GET /api/public/suppliers | Geen |

`contract_type=all` blijft ondersteund en wordt vertaald naar `any`. De oude optionele velden `include_tomorrow`, `year` en `include_ratings` blijven aanvaard, maar geven expliciet aan dat de huidige API die vlag niet gebruikt. Salderen stopt volledig op 1 januari 2027; er is geen geleidelijke afbouw.

Node.js 18 of nieuwer en internettoegang zijn vereist. De client heeft geen eigen prijsmodel, account of API-sleutel. Fouten worden als fouten geretourneerd, niet als fictieve tarieven.

## Prijzen en privacy

Vergelijkingen gebruiken dezelfde motor als de website. Lees bronnen, ophaaltijden, broncontroles, btw/energiebelasting, netbeheerkosten, aannames, schattingen en bonusvoorwaarden uit het resultaat. EUR 0,89/m³ betekent 89 cent/m³, niet 0,89 cent. Getoonde leveranciers zijn de beschikbare catalogus, niet automatisch de volledige markt.

Aanmeldlinks kunnen affiliatevergoedingen opleveren; rangschikking is op prijs, niet op commissie. De gebruiker sluit zelf een contract af. Geen toestemming voor marketing volgt uit een berekening.

## English

This five-tool local stdio compatibility client calls the existing public WattyEnergie API. Prefer the full remote server at https://www.wattyenergie.nl/mcp for current capabilities. The npm package version is independent of the hosted MCP version; it does not claim feature parity. Use returned tax basis, sources, timestamps and uncertainty. No quotes, ratings or future savings are invented.

## Links

- Website: https://www.wattyenergie.nl/
- Handleiding: https://www.wattyenergie.nl/ai-energie-assistent/
- OpenAPI: https://www.wattyenergie.nl/api/public/openapi.json
- Broncode lokale client: https://github.com/BRDEV1990/WattyMPC-Server-
- npm: https://www.npmjs.com/package/wattyenergie-mcp-server
- Privacy: https://www.wattyenergie.nl/privacy/

MIT voor deze client. De licentie omvat niet automatisch de private gehoste applicatie, tariefdata of merkassets.
