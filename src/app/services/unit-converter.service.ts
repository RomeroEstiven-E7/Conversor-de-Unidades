import { Injectable } from '@angular/core';
import {
  CATEGORIES,
  CategoryOption,
  ConversionResult,
  UNITS,
  UnitCategory,
  UnitDefinition,
} from '../models/unit.model';

@Injectable({
  providedIn: 'root',
})
export class UnitConverterService {
  private readonly unitsMap = new Map<string, UnitDefinition>(
    UNITS.map((u) => [u.id, u])
  );

  getCategories(): readonly CategoryOption[] {
    return CATEGORIES;
  }

  getUnitsByCategory(category: UnitCategory): UnitDefinition[] {
    return UNITS.filter((u) => u.category === category);
  }

  getUnitById(id: string): UnitDefinition | undefined {
    return this.unitsMap.get(id);
  }

  validateInput(
    inputValue: string,
    fromUnit: UnitDefinition
  ): { isValid: boolean; errorMessage: string | null; numericValue: number | null } {
    const trimmed = inputValue.trim();

    if (trimmed === '' || trimmed === '-' || trimmed === '+') {
      return {
        isValid: false,
        errorMessage: 'Ingresa un valor numérico a convertir.',
        numericValue: null,
      };
    }

    const numericValue = Number(trimmed);
    if (!Number.isFinite(numericValue)) {
      return {
        isValid: false,
        errorMessage: 'El valor ingresado no es un número válido.',
        numericValue: null,
      };
    }

    // Validación de magnitudes no negativas (Distancia y Peso)
    if ((fromUnit.category === 'distancia' || fromUnit.category === 'peso') && numericValue < 0) {
      return {
        isValid: false,
        errorMessage: `En ${fromUnit.category} no se permiten valores negativos.`,
        numericValue,
      };
    }

    // Validación de Cero Absoluto para Temperatura
    if (fromUnit.category === 'temperatura') {
      if (fromUnit.id === '°C' && numericValue < -273.15) {
        return {
          isValid: false,
          errorMessage: 'La temperatura no puede ser inferior al cero absoluto (-273.15 °C).',
          numericValue,
        };
      }
      if (fromUnit.id === 'K' && numericValue < 0) {
        return {
          isValid: false,
          errorMessage: 'La temperatura no puede ser inferior al cero absoluto (0 K).',
          numericValue,
        };
      }
      if (fromUnit.id === '°F' && numericValue < -459.67) {
        return {
          isValid: false,
          errorMessage: 'La temperatura no puede ser inferior al cero absoluto (-459.67 °F).',
          numericValue,
        };
      }
    }

    return {
      isValid: true,
      errorMessage: null,
      numericValue,
    };
  }

  convert(
    inputValue: string,
    fromUnitId: string,
    toUnitId: string
  ): ConversionResult {
    const fromUnit = this.getUnitById(fromUnitId);
    const toUnit = this.getUnitById(toUnitId);

    if (!fromUnit || !toUnit) {
      return {
        convertedValue: null,
        formattedResult: '---',
        isValid: false,
        errorMessage: 'Unidad de origen o destino no encontrada.',
      };
    }

    if (fromUnit.category !== toUnit.category) {
      return {
        convertedValue: null,
        formattedResult: '---',
        isValid: false,
        errorMessage: 'No es posible convertir entre diferentes categorías.',
      };
    }

    const validation = this.validateInput(inputValue, fromUnit);
    if (!validation.isValid || validation.numericValue === null) {
      return {
        convertedValue: null,
        formattedResult: '---',
        isValid: false,
        errorMessage: validation.errorMessage,
      };
    }

    const val = validation.numericValue;

    if (fromUnit.id === toUnit.id) {
      return {
        convertedValue: val,
        formattedResult: this.formatNumber(val),
        isValid: true,
        errorMessage: null,
      };
    }

    let calculated: number;

    switch (fromUnit.category) {
      case 'distancia': {
        const factorOrigen = fromUnit.baseFactor ?? 1;
        const factorDestino = toUnit.baseFactor ?? 1;
        // Unidad base interna: Metro (m)
        const enMetros = val * factorOrigen;
        calculated = enMetros / factorDestino;
        break;
      }
      case 'peso': {
        const factorOrigen = fromUnit.baseFactor ?? 1;
        const factorDestino = toUnit.baseFactor ?? 1;
        // Unidad base interna: Gramo (g)
        const enGramos = val * factorOrigen;
        calculated = enGramos / factorDestino;
        break;
      }
      case 'temperatura': {
        calculated = this.convertTemperature(val, fromUnit.id, toUnit.id);
        break;
      }
    }

    return {
      convertedValue: calculated,
      formattedResult: this.formatNumber(calculated),
      isValid: true,
      errorMessage: null,
    };
  }

  private convertTemperature(val: number, fromId: string, toId: string): number {
    // Pivote en Celsius
    let celsius: number;
    if (fromId === '°C') {
      celsius = val;
    } else if (fromId === 'K') {
      celsius = val - 273.15;
    } else {
      // °F
      celsius = ((val - 32) * 5) / 9;
    }

    if (toId === '°C') {
      return celsius;
    } else if (toId === 'K') {
      return celsius + 273.15;
    } else {
      // °F
      return (celsius * 9) / 5 + 32;
    }
  }

  formatNumber(value: number): string {
    if (Number.isNaN(value) || !Number.isFinite(value)) {
      return 'Error';
    }

    if (value === 0) {
      return '0';
    }

    const absVal = Math.abs(value);

    // Para valores infinitesimales (< 1e-6) o extremadamente grandes (>= 1e12), usar notación científica
    if (absVal < 1e-6 || absVal >= 1e12) {
      return parseFloat(value.toPrecision(4)).toString().replace('.', ',');
    }

    // Redondear a máximo 6 decimales significativos evitando residuos flotantes
    const factor = 1e6;
    const rounded = Math.round(value * factor) / factor;
    // Formato con separadores estándar pero limpio
    return new Intl.NumberFormat('es-ES', {
      maximumFractionDigits: 6,
      minimumFractionDigits: 0,
    }).format(rounded);
  }
}
