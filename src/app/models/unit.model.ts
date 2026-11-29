export type UnitCategory = 'distancia' | 'peso' | 'temperatura';
export type UnitSystem = 'SI' | 'Imperial';

export interface UnitDefinition {
  readonly id: string;
  readonly name: string;
  readonly symbol: string;
  readonly system: UnitSystem;
  readonly category: UnitCategory;
  readonly baseFactor?: number;
}

export interface CategoryOption {
  readonly id: UnitCategory;
  readonly label: string;
  readonly defaultFromId: string;
  readonly defaultToId: string;
}

export interface ConversionResult {
  readonly convertedValue: number | null;
  readonly formattedResult: string;
  readonly isValid: boolean;
  readonly errorMessage: string | null;
}

export const CATEGORIES: readonly CategoryOption[] = [
  { id: 'distancia', label: 'Distancia', defaultFromId: 'm', defaultToId: 'yd' },
  { id: 'peso', label: 'Peso', defaultFromId: 'kg', defaultToId: 'lb' },
  { id: 'temperatura', label: 'Temperatura', defaultFromId: '°C', defaultToId: '°F' },
];

export const UNITS: readonly UnitDefinition[] = [
  // Distancia - SI (Unidad base: Metro [m])
  { id: 'km', name: 'Kilómetro', symbol: 'km', system: 'SI', category: 'distancia', baseFactor: 1000 },
  { id: 'm', name: 'Metro', symbol: 'm', system: 'SI', category: 'distancia', baseFactor: 1 },
  { id: 'cm', name: 'Centímetro', symbol: 'cm', system: 'SI', category: 'distancia', baseFactor: 0.01 },
  { id: 'mm', name: 'Milímetro', symbol: 'mm', system: 'SI', category: 'distancia', baseFactor: 0.001 },
  // Distancia - Imperial
  { id: 'mi', name: 'Milla', symbol: 'mi', system: 'Imperial', category: 'distancia', baseFactor: 1609.344 },
  { id: 'yd', name: 'Yarda', symbol: 'yd', system: 'Imperial', category: 'distancia', baseFactor: 0.9144 },
  { id: 'ft', name: 'Pie', symbol: 'ft', system: 'Imperial', category: 'distancia', baseFactor: 0.3048 },
  { id: 'in', name: 'Pulgada', symbol: 'in', system: 'Imperial', category: 'distancia', baseFactor: 0.0254 },

  // Peso - SI (Unidad base: Gramo [g])
  { id: 't', name: 'Tonelada', symbol: 't', system: 'SI', category: 'peso', baseFactor: 1000000 },
  { id: 'kg', name: 'Kilogramo', symbol: 'kg', system: 'SI', category: 'peso', baseFactor: 1000 },
  { id: 'g', name: 'Gramo', symbol: 'g', system: 'SI', category: 'peso', baseFactor: 1 },
  { id: 'mg', name: 'Miligramo', symbol: 'mg', system: 'SI', category: 'peso', baseFactor: 0.001 },
  // Peso - Imperial
  { id: 'lb', name: 'Libra', symbol: 'lb', system: 'Imperial', category: 'peso', baseFactor: 453.59237 },
  { id: 'oz', name: 'Onza', symbol: 'oz', system: 'Imperial', category: 'peso', baseFactor: 28.349523125 },

  // Temperatura - SI
  { id: 'K', name: 'Kelvin', symbol: 'K', system: 'SI', category: 'temperatura' },
  { id: '°C', name: 'Celsius', symbol: '°C', system: 'SI', category: 'temperatura' },
  // Temperatura - Imperial
  { id: '°F', name: 'Fahrenheit', symbol: '°F', system: 'Imperial', category: 'temperatura' },
];
