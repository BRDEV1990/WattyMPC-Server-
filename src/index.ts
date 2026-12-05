/**
 * WattyEnergie MCP Server
 * 
 * Model Context Protocol (MCP) server that exposes WattyEnergie's energy calculation
 * and comparison tools to AI assistants like Claude, ChatGPT, and other MCP-compatible clients.
 * 
 * This is the standalone npm package version that communicates with the WattyEnergie API.
 * 
 * Tools provided:
 * - calculate_annual_energy_cost: Calculate all-in yearly energy costs
 * - compare_energy_deals: Compare available energy contracts
 * - get_dynamic_prices: Get real-time dynamic electricity prices
 * - calculate_net_metering: Calculate solar panel net metering benefits
 * - get_supplier_list: Get list of Dutch energy suppliers
 */

// @ts-ignore - MCP SDK imports
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
// @ts-ignore - MCP SDK imports  
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
// @ts-ignore - MCP SDK imports
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

const API_BASE = 'https://www.wattyenergie.nl/api/public';

interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, {
      type: string;
      description: string;
      enum?: string[];
      minimum?: number;
      maximum?: number;
      default?: unknown;
    }>;
    required: string[];
  };
}

const tools: ToolDefinition[] = [
  {
    name: 'calculate_annual_energy_cost',
    description: 'Bereken de jaarlijkse all-in energiekosten voor een Nederlands huishouden op basis van elektriciteit (kWh) en gas (m3) verbruik. Inclusief energiebelasting, netbeheerkosten, BTW en belastingvermindering.',
    inputSchema: {
      type: 'object',
      properties: {
        electricity_kwh: {
          type: 'number',
          description: 'Jaarlijks elektriciteitsverbruik in kWh. Gemiddeld huishouden: 2500-4000 kWh',
          minimum: 0,
          maximum: 50000,
        },
        gas_m3: {
          type: 'number',
          description: 'Jaarlijks gasverbruik in m3. Gemiddeld huishouden: 1000-1800 m3. Gebruik 0 voor all-electric woningen.',
          minimum: 0,
          maximum: 10000,
        },
        has_solar: {
          type: 'boolean',
          description: 'Heeft het huishouden zonnepanelen?',
          default: false,
        },
        solar_production_kwh: {
          type: 'number',
          description: 'Jaarlijkse productie van zonnepanelen in kWh (alleen indien has_solar=true)',
          minimum: 0,
          maximum: 20000,
        },
      },
      required: ['electricity_kwh', 'gas_m3'],
    },
  },
  {
    name: 'compare_energy_deals',
    description: 'Vergelijk de beschikbare contracten in de WattyEnergiecatalogus op jaarkosten. Ondersteunt contracttype en groene stroom. Retourneert de bron, aannames en beschikbare verwijzingslinks; dit is niet automatisch de hele Nederlandse markt.',
    inputSchema: {
      type: 'object',
      properties: {
        electricity_kwh: {
          type: 'number',
          description: 'Jaarlijks elektriciteitsverbruik in kWh',
          minimum: 0,
          maximum: 50000,
        },
        gas_m3: {
          type: 'number',
          description: 'Jaarlijks gasverbruik in m3',
          minimum: 0,
          maximum: 10000,
        },
        contract_type: {
          type: 'string',
          description: 'Filter op contracttype',
          enum: ['all', 'any', 'fixed', 'variable', 'dynamic'],
          default: 'all',
        },
        green_only: {
          type: 'boolean',
          description: 'Alleen groene stroom contracten tonen',
          default: false,
        },
        limit: {
          type: 'number',
          description: 'Maximum aantal resultaten (1-20)',
          minimum: 1,
          maximum: 20,
          default: 5,
        },
      },
      required: ['electricity_kwh', 'gas_m3'],
    },
  },
  {
    name: 'get_dynamic_prices',
    description: 'Haal gepubliceerde dynamische elektriciteitsprijzen van EnergyZero op. Lees beschikbare datums, eenheden, belastingbasis en bronwaarschuwingen in het resultaat.',
    inputSchema: {
      type: 'object',
      properties: {
        include_tomorrow: {
          type: 'boolean',
          description: 'Verouderde compatibiliteitshint. Het resultaat bevat de beschikbare gepubliceerde uren; deze vlag filtert die niet.',
        },
      },
      required: [],
    },
  },
  {
    name: 'calculate_net_metering',
    description: 'Bereken zonnepanelenimpact met salderen tot en met 2026 en zonder salderen vanaf 1 januari 2027. Er is geen geleidelijke afbouw.',
    inputSchema: {
      type: 'object',
      properties: {
        solar_production_kwh: {
          type: 'number',
          description: 'Jaarlijkse productie van zonnepanelen in kWh',
          minimum: 0,
          maximum: 20000,
        },
        electricity_consumption_kwh: {
          type: 'number',
          description: 'Jaarlijks elektriciteitsverbruik in kWh',
          minimum: 0,
          maximum: 50000,
        },
        year: {
          type: 'number',
          description: 'Verouderde compatibiliteitshint. Het resultaat bevat gedateerde scenario’s; deze vlag selecteert geen afzonderlijk jaar.',
          minimum: 2024,
          maximum: 2030,
        },
      },
      required: ['solar_production_kwh', 'electricity_consumption_kwh'],
    },
  },
  {
    name: 'get_supplier_list',
    description: 'Krijg beschikbare leveranciers uit de WattyEnergiecatalogus, niet automatisch de volledige Nederlandse markt. Alleen beschikbare bronvelden worden teruggegeven.',
    inputSchema: {
      type: 'object',
      properties: {
        include_ratings: {
          type: 'boolean',
          description: 'Verouderde compatibiliteitshint. Alleen beschikbare catalogusvelden worden teruggegeven; de vlag filtert die niet.',
        },
      },
      required: [],
    },
  },
];

async function callApi(endpoint: string, params: Record<string, unknown> = {}, method: 'GET' | 'POST' = 'GET'): Promise<unknown> {
  const url = new URL(`${API_BASE}${endpoint}`);
  if (method === 'GET') {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    });
  }

  const response = await fetch(url.toString(), {
    method,
    ...(method === 'POST' ? { body: JSON.stringify(params) } : {}),
    signal: AbortSignal.timeout(20000),
    headers: {
      'User-Agent': 'WattyEnergie-MCP-Server/1.0.1',
      'Accept': 'application/json',
      ...(method === 'POST' ? { 'Content-Type': 'application/json' } : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function handleToolCall(name: string, args: Record<string, unknown> = {}): Promise<string> {
  const definition = tools.find(tool => tool.name === name);
  if (!definition) throw new Error(`Unknown tool: ${name}`);
  for (const key of definition.inputSchema.required) {
    if (args[key] === undefined) throw new Error(`Missing required argument: ${key}`);
  }
  for (const [key, value] of Object.entries(args)) {
    const field = definition.inputSchema.properties[key];
    if (!field) throw new Error(`Unknown argument: ${key}`);
    if (typeof value !== field.type) throw new Error(`Invalid type for ${key}`);
    if (typeof value === 'number' && (!Number.isFinite(value)
      || (field.minimum !== undefined && value < field.minimum)
      || (field.maximum !== undefined && value > field.maximum))) throw new Error(`Invalid range for ${key}`);
    if (field.enum && !field.enum.includes(String(value))) throw new Error(`Invalid value for ${key}`);
  }
  switch (name) {
    case 'calculate_annual_energy_cost': {
      const result = await callApi('/calculate-annual-cost', {
        electricity_kwh: args.electricity_kwh,
        gas_m3: args.gas_m3,
        has_solar: args.has_solar,
        solar_production_kwh: args.solar_production_kwh,
      }, 'POST');
      return JSON.stringify(result, null, 2);
    }

    case 'compare_energy_deals': {
      const result = await callApi('/compare-deals', {
        electricity_kwh: args.electricity_kwh,
        gas_m3: args.gas_m3,
        contract_type: args.contract_type === 'all' ? 'any' : args.contract_type,
        green_only: args.green_only,
        limit: args.limit,
      }, 'POST');
      return JSON.stringify(result, null, 2);
    }

    case 'get_dynamic_prices': {
      const result = await callApi('/dynamic-prices');
      if (args.include_tomorrow !== undefined) return JSON.stringify({ result,
        notice: 'include_tomorrow is een verouderde compatibiliteitshint; de API retourneert de gepubliceerde uren zonder deze vlag te gebruiken.' }, null, 2);
      return JSON.stringify(result, null, 2);
    }

    case 'calculate_net_metering': {
      const result = await callApi('/net-metering-calculator', {
        annual_production_kwh: args.solar_production_kwh,
        annual_consumption_kwh: args.electricity_consumption_kwh,
      }, 'POST');
      if (args.year !== undefined) return JSON.stringify({ result, requested_year: args.year,
        notice: 'De API retourneert gedateerde scenario’s met en zonder salderen. Het gevraagde jaar selecteert geen afzonderlijke berekening.' }, null, 2);
      return JSON.stringify(result, null, 2);
    }

    case 'get_supplier_list': {
      const result = await callApi('/suppliers');
      if (args.include_ratings !== undefined) return JSON.stringify({ result,
        notice: 'include_ratings is een verouderde compatibiliteitshint; alleen beschikbare catalogusvelden worden teruggegeven.' }, null, 2);
      return JSON.stringify(result, null, 2);
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

export async function startServer(): Promise<void> {
  const server = new Server(
    {
      name: 'wattyenergie-mcp-server',
      version: '1.0.1',
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: tools.map(tool => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    })),
  }));

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  server.setRequestHandler(CallToolRequestSchema, async (request: any) => {
    const { name, arguments: args } = request.params;

    try {
      const result = await handleToolCall(name, (args ?? {}) as Record<string, unknown>);
      return {
        content: [
          {
            type: 'text' as const,
            text: result,
          },
        ],
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      return {
        content: [
          {
            type: 'text' as const,
            text: `Error: ${errorMessage}`,
          },
        ],
        isError: true,
      };
    }
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('[WattyEnergie MCP] Server running on stdio');
}

export { tools };
