export type FilamentId = 'pla' | 'petg' | 'abs_asa' | 'tpu' | 'pa_cf';

export interface FilamentProfile {
  id: FilamentId;
  label: string;
  shortLabel: string;
  defaultSpoolCostUsd: number;
  densityGcm3: number;
  minNozzleC: number;
  minBedC: number;
  requiresEnclosure: boolean;
  requiresActiveChamber: boolean;
  requiresHardenedNozzle: boolean;
  typicalFailurePct: number;
  notes: string;
}

export const FILAMENTS: FilamentProfile[] = [
  {
    id: 'pla',
    label: 'PLA / PLA+ (Standard)',
    shortLabel: 'PLA',
    defaultSpoolCostUsd: 20,
    densityGcm3: 1.24,
    minNozzleC: 205,
    minBedC: 55,
    requiresEnclosure: false,
    requiresActiveChamber: false,
    requiresHardenedNozzle: false,
    typicalFailurePct: 6,
    notes: 'Low warp, high stiffness, softens above 55°C. Open-frame printers excel here.',
  },
  {
    id: 'petg',
    label: 'PETG (Functional / Outdoor)',
    shortLabel: 'PETG',
    defaultSpoolCostUsd: 22,
    densityGcm3: 1.27,
    minNozzleC: 240,
    minBedC: 75,
    requiresEnclosure: false,
    requiresActiveChamber: false,
    requiresHardenedNozzle: false,
    typicalFailurePct: 9,
    notes: 'Impact-resistant and UV-tolerant. Needs dry storage (<20% RH) to prevent stringing.',
  },
  {
    id: 'abs_asa',
    label: 'ABS / ASA (High-Temp Enclosed)',
    shortLabel: 'ABS/ASA',
    defaultSpoolCostUsd: 26,
    densityGcm3: 1.05,
    minNozzleC: 260,
    minBedC: 100,
    requiresEnclosure: true,
    requiresActiveChamber: false,
    requiresHardenedNozzle: false,
    typicalFailurePct: 14,
    notes: 'Requires enclosed chamber and 100°C+ bed to prevent corner warping and layer delamination.',
  },
  {
    id: 'tpu',
    label: 'TPU 95A (Flexible Elastomer)',
    shortLabel: 'TPU',
    defaultSpoolCostUsd: 30,
    densityGcm3: 1.21,
    minNozzleC: 225,
    minBedC: 45,
    requiresEnclosure: false,
    requiresActiveChamber: false,
    requiresHardenedNozzle: false,
    typicalFailurePct: 10,
    notes: 'Direct-drive extruder required. Incompatible with standard AMS/CFS feeder tubes; load via rear spool.',
  },
  {
    id: 'pa_cf',
    label: 'PA-CF / PAHT-CF (Carbon Nylon)',
    shortLabel: 'PA-CF',
    defaultSpoolCostUsd: 55,
    densityGcm3: 1.18,
    minNozzleC: 290,
    minBedC: 100,
    requiresEnclosure: true,
    requiresActiveChamber: true,
    requiresHardenedNozzle: true,
    typicalFailurePct: 16,
    notes: 'Abrasive carbon fiber destroys brass nozzles. Needs hardened steel nozzle, active chamber heat, and 70°C filament drying.',
  },
];

export const FILAMENT_MAP: Record<FilamentId, FilamentProfile> = Object.fromEntries(
  FILAMENTS.map((f) => [f.id, f])
) as Record<FilamentId, FilamentProfile>;

export type AffiliateSlug = 'bambu-lab' | 'creality' | 'elegoo' | 'prusa' | 'amazon-filament';

export interface Printer3D {
  id: string;
  name: string;
  brand: string;
  tierEyebrow: string;
  tierCategory: 'Entry Tier' | 'Mid-Range CoreXY' | 'Prosumer Flagship' | 'Large-Format Flagship';
  kinematics: 'CoreXY' | 'Bedslinger';
  buildVolume: { x: number; y: number; z: number };
  maxSpeedMmS: number;
  maxAccelMmS2: number;
  maxNozzleC: number;
  maxBedC: number;
  enclosure: 'Open Frame' | 'Passive Enclosed' | 'Active Heated Chamber';
  chamberHeaterC: number; // 0 if none
  hardenedNozzleStock: boolean;
  multiColorSystem: string;
  dualNozzle: boolean;
  avgPrintPowerW: number;
  supportedFilaments: FilamentId[];
  affiliateSlug: AffiliateSlug;
  ctaLabel: string;
  bestFor: string;
  whoShouldSkip: string;
  strengths: string[];
  tradeoffs: string[];
}

export const PRINTERS_3D: Printer3D[] = [
  {
    id: 'bambu-lab-h2d',
    name: 'Bambu Lab H2D',
    brand: 'Bambu Lab',
    tierEyebrow: 'Flagship Dual-Nozzle',
    tierCategory: 'Large-Format Flagship',
    kinematics: 'CoreXY',
    buildVolume: { x: 350, y: 320, z: 325 },
    maxSpeedMmS: 1000,
    maxAccelMmS2: 20000,
    maxNozzleC: 350,
    maxBedC: 120,
    enclosure: 'Active Heated Chamber',
    chamberHeaterC: 65,
    hardenedNozzleStock: true,
    multiColorSystem: 'Dual-Nozzle + AMS 2 Pro (Active Drying)',
    dualNozzle: true,
    avgPrintPowerW: 260,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'bambu-lab',
    ctaLabel: 'Check Bambu Lab H2D',
    bestFor: 'Low-waste multi-material production, breakaway/soluble supports, and large engineering parts up to 350 mm',
    whoShouldSkip: 'Skip the H2D if you print single-color PLA/PETG parts under 250 mm — the dual-nozzle gantry and 260W chamber heater are overkill for basic hobby or small Etsy prints.',
    strengths: [
      'True dual-nozzle switching cuts multi-material purge waste by 60–80% vs single-nozzle AMS',
      '65°C actively heated chamber + 350°C nozzle handles PA-CF, PPA-CF, and large ASA parts',
      '350 × 320 × 325 mm build volume (325 mm X in dual-nozzle mode) fits full helmets and jigs',
    ],
    tradeoffs: [
      'Higher continuous power draw (~260W average during heated-chamber runs)',
      'Large desk footprint and heavy shipping weight compared to 256 mm machines',
    ],
  },
  {
    id: 'bambu-lab-x1c',
    name: 'Bambu Lab X1C',
    brand: 'Bambu Lab',
    tierEyebrow: 'Prosumer Benchmark',
    tierCategory: 'Prosumer Flagship',
    kinematics: 'CoreXY',
    buildVolume: { x: 256, y: 256, z: 256 },
    maxSpeedMmS: 500,
    maxAccelMmS2: 20000,
    maxNozzleC: 300,
    maxBedC: 110,
    enclosure: 'Passive Enclosed',
    chamberHeaterC: 0,
    hardenedNozzleStock: true,
    multiColorSystem: 'AMS / AMS 2 Pro (up to 16 spools)',
    dualNozzle: false,
    avgPrintPowerW: 135,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'bambu-lab',
    ctaLabel: 'Check Bambu Lab X1C',
    bestFor: 'Turnkey carbon-fiber prototyping and reliable multi-material desktop production in a 256 mm cube',
    whoShouldSkip: 'Skip the X1C if you mostly print PLA/PETG without LiDAR flow calibration needs — the P1S shares the same CoreXY motion system and 256 mm build plate at a much lower hardware tier.',
    strengths: [
      'Stock hardened steel extruder gears and 300°C hardened nozzle ready for PA-CF out of the box',
      'Micro-LiDAR first-layer inspection and spaghetti detection reduce unattended print-farm failures',
      '110°C bed temperature gives stronger ABS/ASA adhesion than the P1S 100°C cap',
    ],
    tradeoffs: [
      'Passive enclosure relies on bed heat (no dedicated 65°C active chamber heater)',
      'Single-nozzle AMS color changes generate significant purge waste on dense multi-color prints',
    ],
  },
  {
    id: 'bambu-lab-p1s',
    name: 'Bambu Lab P1S',
    brand: 'Bambu Lab',
    tierEyebrow: 'Print-Farm Workhorse',
    tierCategory: 'Mid-Range CoreXY',
    kinematics: 'CoreXY',
    buildVolume: { x: 256, y: 256, z: 256 },
    maxSpeedMmS: 500,
    maxAccelMmS2: 20000,
    maxNozzleC: 300,
    maxBedC: 100,
    enclosure: 'Passive Enclosed',
    chamberHeaterC: 0,
    hardenedNozzleStock: false,
    multiColorSystem: 'AMS / AMS 2 Pro (up to 16 spools)',
    dualNozzle: false,
    avgPrintPowerW: 125,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'bambu-lab',
    ctaLabel: 'Check Bambu Lab P1S',
    bestFor: 'Etsy print farms, enclosed ABS/ASA enclosures, and high-throughput PLA/PETG production',
    whoShouldSkip: 'Skip the P1S if you print abrasive PA-CF daily without wanting to swap to a hardened nozzle/gear kit, or if you need an active 60°C+ chamber heater for tall nylon parts.',
    strengths: [
      'Identical 256 × 256 × 256 mm CoreXY kinematics and speed to the X1C',
      'Low ~125W average power draw keeps electricity under $0.03/hr at standard US rates',
      'Proven fleet reliability for 24/7 commercial print farms with fast hotend swaps',
    ],
    tradeoffs: [
      'Ships with stainless steel nozzle/gears (hardened upgrade required for CF/GF filaments)',
      'Basic monochrome screen and lower-framerate 720p monitoring camera vs X1C',
    ],
  },
  {
    id: 'bambu-lab-a1',
    name: 'Bambu Lab A1',
    brand: 'Bambu Lab',
    tierEyebrow: 'Open-Frame Best Seller',
    tierCategory: 'Entry Tier',
    kinematics: 'Bedslinger',
    buildVolume: { x: 256, y: 256, z: 256 },
    maxSpeedMmS: 500,
    maxAccelMmS2: 10000,
    maxNozzleC: 300,
    maxBedC: 100,
    enclosure: 'Open Frame',
    chamberHeaterC: 0,
    hardenedNozzleStock: false,
    multiColorSystem: 'AMS Lite (4 spools, open air)',
    dualNozzle: false,
    avgPrintPowerW: 110,
    supportedFilaments: ['pla', 'petg', 'tpu'],
    affiliateSlug: 'bambu-lab',
    ctaLabel: 'Check Bambu Lab A1',
    bestFor: 'Full-size 256 mm PLA, PETG, and TPU prints with fast quick-swap nozzles and quiet operation',
    whoShouldSkip: 'Skip the A1 if you plan to print ABS, ASA, or Nylon — an open bedslinger lacks thermal containment, causing severe warping and fumes on engineering polymers.',
    strengths: [
      'Full 256 × 256 × 256 mm build plate with 1-clip toolless nozzle swaps (0.2–0.8 mm)',
      'Active eddy-current flow dynamics calibration produces crisp corners on PLA and PETG',
      'Whisper-quiet motor noise cancellation ideal for home offices and studios',
    ],
    tradeoffs: [
      'Open frame cannot reliably print ABS, ASA, or PA-CF',
      'Moving Y-axis bed shakes tall, thin prints at high speed and requires deeper desk clearance',
    ],
  },
  {
    id: 'bambu-lab-a1-mini',
    name: 'Bambu Lab A1 Mini',
    brand: 'Bambu Lab',
    tierEyebrow: 'Compact Starter',
    tierCategory: 'Entry Tier',
    kinematics: 'Bedslinger',
    buildVolume: { x: 180, y: 180, z: 180 },
    maxSpeedMmS: 500,
    maxAccelMmS2: 10000,
    maxNozzleC: 300,
    maxBedC: 80,
    enclosure: 'Open Frame',
    chamberHeaterC: 0,
    hardenedNozzleStock: false,
    multiColorSystem: 'AMS Lite (4 spools, open air)',
    dualNozzle: false,
    avgPrintPowerW: 65,
    supportedFilaments: ['pla', 'petg', 'tpu'],
    affiliateSlug: 'bambu-lab',
    ctaLabel: 'Check Bambu Lab A1 Mini',
    bestFor: 'Small miniatures, keychains, Gridfinity bins, and ultra-low-power (~65W) desktop PLA/PETG printing',
    whoShouldSkip: 'Skip the A1 Mini if any part exceeds 180 mm on X, Y, or Z — helmets, full-size keyboard cases, and most cosplay props require splitting into glued pieces.',
    strengths: [
      'Lowest electricity draw in the 2026 lineup (~65W average during PLA runs)',
      'Pre-assembled out of the box with full auto-leveling and quick-swap nozzles',
      'Tiny desk footprint fits bookshelves and small studio corners',
    ],
    tradeoffs: [
      '180 × 180 × 180 mm volume is 65% smaller by volume than a 256 mm cube',
      '80°C max bed temperature and open frame strictly limit it to PLA, PETG, and TPU',
    ],
  },
  {
    id: 'prusa-core-one',
    name: 'Prusa Core One',
    brand: 'Prusa Research',
    tierEyebrow: 'Open-Source CoreXY',
    tierCategory: 'Prosumer Flagship',
    kinematics: 'CoreXY',
    buildVolume: { x: 250, y: 220, z: 270 },
    maxSpeedMmS: 400,
    maxAccelMmS2: 10000,
    maxNozzleC: 290,
    maxBedC: 120,
    enclosure: 'Active Heated Chamber',
    chamberHeaterC: 55,
    hardenedNozzleStock: false,
    multiColorSystem: 'MMU3 (5 spools, ultra-low purge waste)',
    dualNozzle: false,
    avgPrintPowerW: 130,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'prusa',
    ctaLabel: 'Check Prusa Core One',
    bestFor: 'Repairable, cloud-free CoreXY production with 55°C active chamber temperature control and low-waste MMU3',
    whoShouldSkip: 'Skip the Core One if you need >250 mm X/Y bed width or want plug-and-play cloud app convenience without ever touching firmware or mechanical upgrades.',
    strengths: [
      'Steel exoskeleton enclosure with 55°C active chamber temperature regulation and 120°C bed',
      'MMU3 retracts filament cleanly instead of cutting/pooping, slashing multi-color purge waste',
      '100% offline LAN operation, open-source schematics, and long-term EU/US spare parts support',
    ],
    tradeoffs: [
      '250 × 220 mm XY footprint is slightly narrower on Y than 256 × 256 mm rivals',
      '290°C stock hotend cap sits below 350°C high-temp engineering rivals',
    ],
  },
  {
    id: 'creality-k2-plus',
    name: 'Creality K2 Plus',
    brand: 'Creality',
    tierEyebrow: '350mm Large Format',
    tierCategory: 'Large-Format Flagship',
    kinematics: 'CoreXY',
    buildVolume: { x: 350, y: 350, z: 350 },
    maxSpeedMmS: 600,
    maxAccelMmS2: 30000,
    maxNozzleC: 350,
    maxBedC: 120,
    enclosure: 'Active Heated Chamber',
    chamberHeaterC: 60,
    hardenedNozzleStock: true,
    multiColorSystem: 'CFS (Creality Filament System, up to 16 spools)',
    dualNozzle: false,
    avgPrintPowerW: 240,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'creality',
    ctaLabel: 'Check Creality K2 Plus',
    bestFor: 'Full-scale 350 mm³ cosplay helmets, large automotive ducts, and batch-nested Etsy plates',
    whoShouldSkip: 'Skip the K2 Plus if your desk is under 60 cm deep or you print mostly single small parts — heating a 350 mm bed consumes nearly double the electricity of a 256 mm printer.',
    strengths: [
      'Massive 350 × 350 × 350 mm build volume (42.8 liters — 2.55× a 256 mm cube)',
      '60°C active chamber heater + 350°C hardened nozzle + FOC closed-loop step-servo motors',
      'Open Klipper-based architecture with CFS RFID multi-color support',
    ],
    tradeoffs: [
      'Single-nozzle CFS color changes still create purge waste on dense multi-color models',
      'Higher warmup time and ~240W average power draw on heated-bed runs',
    ],
  },
  {
    id: 'elegoo-centauri-carbon',
    name: 'Elegoo Centauri Carbon',
    brand: 'Elegoo',
    tierEyebrow: 'Best Enclosed Value',
    tierCategory: 'Mid-Range CoreXY',
    kinematics: 'CoreXY',
    buildVolume: { x: 256, y: 256, z: 256 },
    maxSpeedMmS: 500,
    maxAccelMmS2: 20000,
    maxNozzleC: 320,
    maxBedC: 110,
    enclosure: 'Passive Enclosed',
    chamberHeaterC: 0,
    hardenedNozzleStock: true,
    multiColorSystem: 'Single-spool stock (multi-color module optional)',
    dualNozzle: false,
    avgPrintPowerW: 130,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'elegoo',
    ctaLabel: 'Check Centauri Carbon',
    bestFor: 'High-speed single-color carbon-fiber, ABS/ASA, and functional PETG parts on a tight hardware budget',
    whoShouldSkip: 'Skip the Centauri Carbon if multi-color printing on Day 1 is mandatory — choose a Bambu Lab P1S/AMS or Anycubic Kobra S1 Combo for mature 4–16 color workflows.',
    strengths: [
      'Die-cast aluminum CoreXY frame with 320°C hardened steel nozzle and 110°C bed included stock',
      '256 × 256 × 256 mm build plate matches industry-standard build sheets',
      'Strong price-to-spec ratio for single-color functional and carbon-fiber prototyping',
    ],
    tradeoffs: [
      'Multi-color ecosystem is less mature than Bambu Lab AMS or Prusa MMU3',
      'Passive enclosure (no active chamber heater) and louder chamber exhaust fan under load',
    ],
  },
  {
    id: 'qidi-plus-4',
    name: 'QIDI Plus 4',
    brand: 'QIDI Tech',
    tierEyebrow: 'High-Temp Engineering',
    tierCategory: 'Prosumer Flagship',
    kinematics: 'CoreXY',
    buildVolume: { x: 305, y: 305, z: 280 },
    maxSpeedMmS: 600,
    maxAccelMmS2: 20000,
    maxNozzleC: 370,
    maxBedC: 120,
    enclosure: 'Active Heated Chamber',
    chamberHeaterC: 65,
    hardenedNozzleStock: true,
    multiColorSystem: 'QIDI Box (4–16 spools optional)',
    dualNozzle: false,
    avgPrintPowerW: 220,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'amazon-filament',
    ctaLabel: 'Check QIDI Plus 4',
    bestFor: '305 mm engineering parts in PA-CF, PPS-CF, PC, and ASA that demand 370°C nozzle + 65°C active chamber',
    whoShouldSkip: 'Skip the QIDI Plus 4 if you only print decorative PLA figurines — its 370°C hotend and 65°C chamber heater add cost and wattage you will never use on PLA.',
    strengths: [
      '370°C bi-metal hardened nozzle + 65°C active chamber heater unlocks PPS-CF and high-temp nylons',
      'Generous 305 × 305 × 280 mm build volume bridges the gap between 256 mm and 350 mm machines',
      'Open Klipper firmware with Mainsail/Fluidd access and zero forced cloud lock-in',
    ],
    tradeoffs: [
      'Slicer profiles and mobile app polish trail Bambu Studio for pure beginners',
      '~220W average draw when active chamber heater cycles during engineering prints',
    ],
  },
  {
    id: 'anycubic-kobra-s1-combo',
    name: 'Anycubic Kobra S1 Combo',
    brand: 'Anycubic',
    tierEyebrow: 'Active-Drying Multi-Color',
    tierCategory: 'Mid-Range CoreXY',
    kinematics: 'CoreXY',
    buildVolume: { x: 250, y: 250, z: 250 },
    maxSpeedMmS: 600,
    maxAccelMmS2: 20000,
    maxNozzleC: 320,
    maxBedC: 120,
    enclosure: 'Passive Enclosed',
    chamberHeaterC: 0,
    hardenedNozzleStock: false,
    multiColorSystem: 'ACE Pro (4–8 spools with built-in 55°C filament dryer)',
    dualNozzle: false,
    avgPrintPowerW: 140,
    supportedFilaments: ['pla', 'petg', 'abs_asa', 'tpu', 'pa_cf'],
    affiliateSlug: 'amazon-filament',
    ctaLabel: 'Check Kobra S1 Combo',
    bestFor: 'Humid workshops needing enclosed CoreXY + built-in active filament drying inside the multi-color unit',
    whoShouldSkip: 'Skip the Kobra S1 Combo if you rely on ultra-fast 3rd-party MakerWorld print profiles or need an actively heated build chamber for warp-prone nylon.',
    strengths: [
      'ACE Pro multi-color box dries PETG/ABS/TPU at up to 55°C while printing',
      '320°C quick-release hotend and 120°C heatbed inside a quiet 44 dB CoreXY enclosure',
      '250 × 250 × 250 mm volume handles standard functional and multi-color prints',
    ],
    tradeoffs: [
      'Nozzle/gear swap needed for sustained abrasive CF filaments',
      'Slightly smaller 250 mm³ envelope vs 256 mm³ Bambu/Elegoo plates',
    ],
  },
];

export const PRINTER_MAP: Record<string, Printer3D> = Object.fromEntries(
  PRINTERS_3D.map((p) => [p.id, p])
);

export interface PrintCostInput {
  grams: number;
  spoolCostUsd: number;
  hours: number;
  material: FilamentId;
  kwhRate: number;
  failurePct: number;
  markupMultiplier: number;
  depreciationPerHour?: number;
  partX: number;
  partY: number;
  partZ: number;
  multiColor?: boolean;
}

export interface PrintCostResult {
  filamentCost: number;
  electricityCost: number;
  depreciationCost: number;
  failureBufferCost: number;
  landedUnitCost: number;
  suggestedPrice: number;
  netProfitPerUnit: number;
  grossMarginPct: number;
  profitPerPrintHour: number;
  kwhUsed: number;
  matchedPrinter: Printer3D;
  fitsVolume: boolean;
  fitReason: string;
}

export function matchBestPrinter(input: {
  material: FilamentId;
  partX: number;
  partY: number;
  partZ: number;
  multiColor?: boolean;
}): { printer: Printer3D; fitsVolume: boolean; reason: string } {
  const mat = FILAMENT_MAP[input.material] || FILAMENT_MAP.pla;
  const maxXY = Math.max(input.partX, input.partY);
  const minXY = Math.min(input.partX, input.partY);
  const z = input.partZ;

  // Filter printers that physically fit the part (allowing 90-degree XY rotation)
  const fitting = PRINTERS_3D.filter((p) => {
    const pMaxXY = Math.max(p.buildVolume.x, p.buildVolume.y);
    const pMinXY = Math.min(p.buildVolume.x, p.buildVolume.y);
    return pMaxXY >= maxXY && pMinXY >= minXY && p.buildVolume.z >= z;
  });

  if (fitting.length === 0) {
    // Part exceeds 350mm cube; recommend Creality K2 Plus (largest 350x350x350) with split warning
    return {
      printer: PRINTER_MAP['creality-k2-plus'],
      fitsVolume: false,
      reason: `Part (${input.partX}×${input.partY}×${input.partZ} mm) exceeds standard 350 mm desktop beds — split in slicer and print on Creality K2 Plus (350×350×350 mm).`,
    };
  }

  // Filter by material compatibility
  const compatible = fitting.filter((p) => {
    if (!p.supportedFilaments.includes(mat.id)) return false;
    if (mat.requiresEnclosure && p.enclosure === 'Open Frame') return false;
    if (mat.requiresActiveChamber && p.chamberHeaterC < 50) return false;
    return true;
  });

  const pool = compatible.length > 0 ? compatible : fitting;

  // Decision logic: match tightest value-optimal machine for exact inputs
  let chosen: Printer3D;
  if (mat.id === 'pa_cf') {
    if (maxXY > 305 || z > 280) {
      chosen = pool.find((p) => p.id === 'bambu-lab-h2d') || pool.find((p) => p.id === 'creality-k2-plus') || pool[0];
    } else if (input.multiColor) {
      chosen = pool.find((p) => p.id === 'bambu-lab-h2d') || pool.find((p) => p.id === 'qidi-plus-4') || pool[0];
    } else {
      chosen = pool.find((p) => p.id === 'qidi-plus-4') || pool.find((p) => p.id === 'prusa-core-one') || pool[0];
    }
  } else if (mat.id === 'abs_asa') {
    if (maxXY > 256 || z > 256) {
      chosen = pool.find((p) => p.id === 'creality-k2-plus') || pool.find((p) => p.id === 'qidi-plus-4') || pool[0];
    } else if (input.multiColor) {
      chosen = pool.find((p) => p.id === 'bambu-lab-p1s') || pool.find((p) => p.id === 'anycubic-kobra-s1-combo') || pool[0];
    } else {
      chosen = pool.find((p) => p.id === 'bambu-lab-p1s') || pool.find((p) => p.id === 'elegoo-centauri-carbon') || pool[0];
    }
  } else {
    // PLA / PETG / TPU
    if (maxXY > 256 || z > 256) {
      chosen = input.multiColor
        ? pool.find((p) => p.id === 'bambu-lab-h2d') || pool.find((p) => p.id === 'creality-k2-plus') || pool[0]
        : pool.find((p) => p.id === 'creality-k2-plus') || pool.find((p) => p.id === 'qidi-plus-4') || pool[0];
    } else if (maxXY <= 180 && z <= 180 && !mat.requiresEnclosure) {
      chosen = pool.find((p) => p.id === 'bambu-lab-a1-mini') || pool[0];
    } else {
      chosen = pool.find((p) => p.id === 'bambu-lab-a1') || pool.find((p) => p.id === 'bambu-lab-p1s') || pool[0];
    }
  }

  const reason = `Fits ${input.partX}×${input.partY}×${input.partZ} mm inside ${chosen.buildVolume.x}×${chosen.buildVolume.y}×${chosen.buildVolume.z} mm with ${chosen.maxNozzleC}°C nozzle (${chosen.enclosure}) for ${mat.shortLabel}.`;
  return { printer: chosen, fitsVolume: true, reason };
}

export function calculatePrintCost(input: PrintCostInput): PrintCostResult {
  const grams = Math.max(1, Math.min(10000, Number(input.grams) || 100));
  const spoolCostUsd = Math.max(5, Math.min(250, Number(input.spoolCostUsd) || 20));
  const hours = Math.max(0.1, Math.min(500, Number(input.hours) || 3));
  const kwhRate = Math.max(0.01, Math.min(1.5, Number(input.kwhRate) || 0.16));
  const failurePct = Math.max(0, Math.min(60, Number(input.failurePct) || 10));
  const markupMultiplier = Math.max(1.1, Math.min(12, Number(input.markupMultiplier) || 3.0));
  const depreciationPerHour = Math.max(0, Math.min(5, Number(input.depreciationPerHour ?? 0.35)));
  const partX = Math.max(10, Math.min(500, Number(input.partX) || 140));
  const partY = Math.max(10, Math.min(500, Number(input.partY) || 110));
  const partZ = Math.max(5, Math.min(500, Number(input.partZ) || 65));

  const match = matchBestPrinter({
    material: input.material,
    partX,
    partY,
    partZ,
    multiColor: input.multiColor,
  });

  const filamentCost = (grams / 1000) * spoolCostUsd;
  const kwhUsed = (match.printer.avgPrintPowerW / 1000) * hours;
  const electricityCost = kwhUsed * kwhRate;
  const depreciationCost = hours * depreciationPerHour;
  const baseDirectCost = filamentCost + electricityCost + depreciationCost;
  const failureBufferCost = baseDirectCost * (failurePct / 100);
  const landedUnitCost = baseDirectCost + failureBufferCost;
  const suggestedPrice = landedUnitCost * markupMultiplier;
  const netProfitPerUnit = suggestedPrice - landedUnitCost;
  const grossMarginPct = suggestedPrice > 0 ? (netProfitPerUnit / suggestedPrice) * 100 : 0;
  const profitPerPrintHour = hours > 0 ? netProfitPerUnit / hours : 0;

  return {
    filamentCost: Number(filamentCost.toFixed(2)),
    electricityCost: Number(electricityCost.toFixed(2)),
    depreciationCost: Number(depreciationCost.toFixed(2)),
    failureBufferCost: Number(failureBufferCost.toFixed(2)),
    landedUnitCost: Number(landedUnitCost.toFixed(2)),
    suggestedPrice: Number(suggestedPrice.toFixed(2)),
    netProfitPerUnit: Number(netProfitPerUnit.toFixed(2)),
    grossMarginPct: Number(grossMarginPct.toFixed(1)),
    profitPerPrintHour: Number(profitPerPrintHour.toFixed(2)),
    kwhUsed: Number(kwhUsed.toFixed(3)),
    matchedPrinter: match.printer,
    fitsVolume: match.fitsVolume,
    fitReason: match.reason,
  };
}
