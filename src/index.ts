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

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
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
    description: 'Vergelijk alle beschikbare Nederlandse energiecontracten en vind de beste deals gesorteerd op jaarkosten. Ondersteunt filtering op contracttype (vast/dynamisch) en groene stroom. Elke deal bevat een signup_url waarmee gebruikers direct kunnen overstappen.',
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
          enum: ['all', 'fixed', 'dynamic'],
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
    description: 'Haal de gepubliceerde dynamische elektriciteitsprijzen van EnergyZero op. Lees de beschikbare datums, eenheden, belastingbasis en eventuele bronwaarschuwingen in het resultaat.',
    inputSchema: {
      type: 'object',
      properties: {
        include_tomorrow: {
          type: 'boolean',
          description: 'Verouderde compatibiliteitshint. De actuele API retourneert de beschikbare gepubliceerde uren en filtert niet op deze vlag.',
        },
      },
      required: [],
    },
  },
  {
    name: 'calculate_net_metering',
    description: 'Bereken de impact van saldering voor zonnepanelen onder huidige en toekomstige regelgeving (afbouw naar 2027).',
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
          description: 'Verouderde compatibiliteitshint; de actuele API levert gedateerde scenario’s, geen willekeurige jaarselectie.',
          minimum: 2024,
          maximum: 2030,
        },
      },
      required: ['solar_production_kwh', 'electricity_consumption_kwh'],
    },
  },
  {
    name: 'get_supplier_list',
    description: 'Krijg de beschikbare leveranciers uit de WattyEnergiecatalogus. Dit is niet automatisch de gehele Nederlandse markt; alleen beschikbare bronvelden worden teruggegeven.',
    inputSchema: {
      type: 'object',
      properties: {
        include_ratings: {
          type: 'boolean',
          description: 'Verouderde compatibiliteitshint. De actuele API retourneert de beschikbare catalogusvelden en filtert niet op deze vlag.',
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
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    method,
    ...(method === 'POST' ? { body: JSON.stringify(params) } : {}),
    signal: AbortSignal.timeout(20000),
    headers: {
      'User-Agent': 'WattyEnergie-MCP-Server/1.0',
      'Accept': 'application/json',
      ...(method === 'POST' ? { 'Content-Type': 'application/json' } : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

async function handleToolCall(name: string, args: Record<string, unknown>): Promise<string> {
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
        contract_type: args.contract_type,
        green_only: args.green_only,
        limit: args.limit,
      }, 'POST');
      return JSON.stringify(result, null, 2);
    }

    case 'get_dynamic_prices': {
      const result = await callApi('/dynamic-prices');
      if (args.include_tomorrow !== undefined) {
        return JSON.stringify({
          result,
          notice: 'include_tomorrow is een verouderde compatibiliteitshint. Het resultaat bevat de door de API gepubliceerde uren, zonder filter op deze vlag.',
        }, null, 2);
      }
      return JSON.stringify(result, null, 2);
    }

    case 'calculate_net_metering': {
      const result = await callApi('/net-metering-calculator', {
        annual_production_kwh: args.solar_production_kwh,
        annual_consumption_kwh: args.electricity_consumption_kwh,
      }, 'POST');
      if (args.year !== undefined) {
        return JSON.stringify({
          result,
          requested_year: args.year,
          notice: 'De actuele API retourneert de gedateerde scenario’s met en zonder salderen. Het gevraagde jaar selecteert geen afzonderlijke berekening; lees de jaartallen en aannames in het resultaat.',
        }, null, 2);
      }
      return JSON.stringify(result, null, 2);
    }

    case 'get_supplier_list': {
      const result = await callApi('/suppliers');
      if (args.include_ratings !== undefined) {
        return JSON.stringify({
          result,
          notice: 'include_ratings is een verouderde compatibiliteitshint. Alleen beschikbare catalogusvelden worden teruggegeven; de vlag filtert deze niet.',
        }, null, 2);
      }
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
      version: '1.0.0',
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
    })),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      const result = await handleToolCall(name, args as Record<string, unknown>);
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
