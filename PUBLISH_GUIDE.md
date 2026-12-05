# Publicatie van de WattyEnergie-koppeling

De primaire integratie is de bestaande **remote Streamable HTTP-server**:

`https://www.wattyenergie.nl/mcp`

Een npm-publicatie is hiervoor niet vereist. Het oude stdio-pakket in deze map is een afzonderlijke compatibiliteitsclient, niet de registratie van de remote server.

De nieuwe remote-only `server.json`, openbare documentatie en SDK-voorbeelden staan in `integrations/watty-mcp-public/`. Publiceer nooit de volledige private applicatie of Git-historie. De exacte export-allowlist, domeinverificatie, releasecontroles, automatisering en externe blokkades staan in `docs/ai-infrastructure-release.md`.

De werkelijk gepubliceerde namespace is `io.github.BRDEV1990/wattyenergie`, met GitHub-eigenaarsverificatie. Maak geen tweede domeinvermelding aan. Een MCP Registry-vermelding is ook geen ChatGPT Directory-goedkeuring.

## Lokale npm-patch

`wattyenergie-mcp-server@1.0.0` bestaat, maar gebruikt vervallen API-routes. Versie 1.0.1 is voorbereid en getest. Publicatietoegang gaf HTTP 401 op 5 december 2026, dus 1.0.1 is nog niet gepubliceerd. Werk de projectsecret via de beveiligde Secrets-voorziening bij; zet geen token in broncode of chat. Bouw en inspecteer alleen dit vijf-toolpakket, publiceer na geslaagde toegang en controleer de echte npm-tarball daarna. Gebruik nooit de niet-bestaande naam `@wattyenergie/mcp-server`.

Gebruik uitsluitend de officiële instructies:

- https://modelcontextprotocol.io/registry/quickstart
- https://modelcontextprotocol.io/registry/authentication
- https://modelcontextprotocol.io/registry/remote-servers
- https://developers.openai.com/plugins/deploy/submission

Geen repository, npm-pakket, directorygoedkeuring of automatische update is gepubliceerd alleen doordat deze bestanden bestaan.
