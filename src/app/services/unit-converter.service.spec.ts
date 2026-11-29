import { TestBed } from '@angular/core/testing';
import { UnitConverterService } from './unit-converter.service';

describe('UnitConverterService', () => {
  let service: UnitConverterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnitConverterService);
  });

  it('debe crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  describe('Conversiones de Distancia', () => {
    it('debe convertir metros a pies correctamente (1 m ≈ 3.28084 ft)', () => {
      const res = service.convert('1', 'm', 'ft');
      expect(res.isValid).toBe(true);
      expect(res.convertedValue).toBeCloseTo(3.28084, 4);
    });

    it('debe convertir millas a kilómetros (1 mi = 1.609344 km)', () => {
      const res = service.convert('1', 'mi', 'km');
      expect(res.isValid).toBe(true);
      expect(res.convertedValue).toBeCloseTo(1.609344, 4);
    });

    it('debe rechazar distancias negativas', () => {
      const res = service.convert('-5', 'm', 'ft');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('no se permiten valores negativos');
    });
  });

  describe('Conversiones de Peso', () => {
    it('debe convertir kilogramos a libras (1 kg ≈ 2.20462 lb)', () => {
      const res = service.convert('1', 'kg', 'lb');
      expect(res.isValid).toBe(true);
      expect(res.convertedValue).toBeCloseTo(2.20462, 4);
    });

    it('debe rechazar pesos negativos', () => {
      const res = service.convert('-10', 'kg', 'lb');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('no se permiten valores negativos');
    });
  });

  describe('Conversiones de Temperatura y Cero Absoluto', () => {
    it('debe convertir Celsius a Fahrenheit (0 °C = 32 °F)', () => {
      const res = service.convert('0', '°C', '°F');
      expect(res.isValid).toBe(true);
      expect(res.convertedValue).toBe(32);
    });

    it('debe convertir Celsius a Kelvin (100 °C = 373.15 K)', () => {
      const res = service.convert('100', '°C', 'K');
      expect(res.isValid).toBe(true);
      expect(res.convertedValue).toBe(373.15);
    });

    it('debe rechazar temperaturas por debajo del cero absoluto en °C (< -273.15 °C)', () => {
      const res = service.convert('-274', '°C', '°F');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('cero absoluto');
    });

    it('debe rechazar temperaturas por debajo de 0 K', () => {
      const res = service.convert('-1', 'K', '°C');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('cero absoluto');
    });

    it('debe rechazar temperaturas por debajo de -459.67 °F', () => {
      const res = service.convert('-460', '°F', '°C');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('cero absoluto');
    });
  });

  describe('Validaciones de formato', () => {
    it('debe indicar error en valores no numéricos', () => {
      const res = service.convert('abc', 'm', 'ft');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('no es un número válido');
    });

    it('debe solicitar valor cuando la entrada está vacía', () => {
      const res = service.convert('', 'm', 'ft');
      expect(res.isValid).toBe(false);
      expect(res.errorMessage).toContain('Ingresa un valor numérico');
    });

    it('debe formatear valores infinitesimales en notación científica sin truncar a 0', () => {
      const res = service.convert('1', 'mg', 't');
      expect(res.isValid).toBe(true);
      expect(res.formattedResult).toBe('1e-9');
    });
  });
});
