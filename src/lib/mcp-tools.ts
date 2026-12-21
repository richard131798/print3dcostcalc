import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  calculatePrintCost,
  FILAMENT_MAP,
  PRINTERS_3D,
  type FilamentId,
} from '../data/printers-3d';

export const SITE_MCP_QUERIES: string[] = [
  `Calculate 3D print filament, electricity, and profit margin for a 150g PETG part taking 5 hours on ${SITE.name}`,
  `Match a 280x240x120 mm PA-CF part to the right 2026 CoreXY 3D printer on ${SITE.name}`,
  `Compare 2026 3D printer build volumes, nozzle temperatures, and average wattage`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_3d_print_cost',
    description:
      'Calculate exact 3D print landed unit cost (filament + kWh electricity + machine depreciation + failure buffer), suggested Etsy/B2B selling price, net profit per print hour, and best-matched 2026 3D printer for the given part dimensions and material.',
    inputSchema: {
      type: 'object',
      properties: {
        grams: {
          type: 'number',
          description: 'Filament weight in grams including supports and purge (1 to 10000). Default 145.',
        },
        spool_cost_usd: {
          type: 'number',
          description: 'Filament spool cost per 1kg in USD (10 to 200). Default 20.',
        },
        hours: {
          type: 'number',
          description: 'Total print time in hours (0.1 to 500). Default 4.2.',
        },
        material: {
          type: 'string',
          enum: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
          description: 'Polymer family: pla, petg, abs_asa, tpu, or pa_cf. Default pla.',
        },
        kwh_rate: {
          type: 'number',
          description: 'Electricity rate in USD per kWh. Default 0.16.',
        },
        failure_pct: {
          type: 'number',
          description: 'Failure/scrap buffer percentage (0 to 60). Default 8.',
        },
        markup_multiplier: {
          type: 'number',
          description: 'Target retail/B2B markup multiplier over landed unit cost (1.2 to 10). Default 3.2.',
        },
        part_x_mm: {
          type: 'number',
          description: 'Part bounding box X dimension in mm. Default 150.',
        },
        part_y_mm: {
          type: 'number',
          description: 'Part bounding box Y dimension in mm. Default 120.',
        },
        part_z_mm: {
          type: 'number',
          description: 'Part bounding box Z height in mm. Default 70.',
        },
        multi_color: {
          type: 'boolean',
          description: 'Whether multi-color/multi-material switching is required. Default false.',
        },
      },
      required: ['grams', 'hours'],
    },
    annotations: {
      readOnlyHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
    handler: async (rawArgs) => {
      const args = (rawArgs || {}) as Record<string, unknown>;
      const rawMat = String(args.material || 'pla').toLowerCase() as FilamentId;
      const material: FilamentId = FILAMENT_MAP[rawMat] ? rawMat : 'pla';
      const defaultSpool = FILAMENT_MAP[material].defaultSpoolCostUsd;

      const res = calculatePrintCost({
        grams: Number(args.grams ?? 145),
        spoolCostUsd: Number(args.spool_cost_usd ?? defaultSpool),
        hours: Number(args.hours ?? 4.2),
        material,
        kwhRate: Number(args.kwh_rate ?? 0.16),
        failurePct: Number(args.failure_pct ?? FILAMENT_MAP[material].typicalFailurePct),
        markupMultiplier: Number(args.markup_multiplier ?? 3.2),
        partX: Number(args.part_x_mm ?? 150),
        partY: Number(args.part_y_mm ?? 120),
        partZ: Number(args.part_z_mm ?? 70),
        multiColor: Boolean(args.multi_color),
      });

      const p = res.matchedPrinter;
      return {
        calculator_url: `${SITE.url}/?grams=${Math.round(Number(args.grams ?? 145))}&hours=${Number(args.hours ?? 4.2)}&mat=${material}`,
        cost_breakdown_usd: {
          filament: res.filamentCost,
          electricity: res.electricityCost,
          depreciation: res.depreciationCost,
          failure_buffer: res.failureBufferCost,
          landed_unit_cost: res.landedUnitCost,
        },
        pricing_usd: {
          suggested_retail_price: res.suggestedPrice,
          net_profit_per_unit: res.netProfitPerUnit,
          gross_margin_pct: res.grossMarginPct,
          profit_per_print_hour: res.profitPerPrintHour,
        },
        energy: {
          kwh_used: res.kwhUsed,
          printer_avg_watts: p.avgPrintPowerW,
        },
        matched_2026_printer: {
          id: p.id,
          name: p.name,
          tier: p.tierCategory,
          kinematics: p.kinematics,
          build_volume_mm: `${p.buildVolume.x}x${p.buildVolume.y}x${p.buildVolume.z}`,
          max_nozzle_c: p.maxNozzleC,
          max_bed_c: p.maxBedC,
          enclosure: p.enclosure,
          fits_volume: res.fitsVolume,
          fit_reason: res.fitReason,
          who_should_skip: p.whoShouldSkip,
        },
        total_printers_benchmarked: PRINTERS_3D.length,
      };
    },
  },
];
