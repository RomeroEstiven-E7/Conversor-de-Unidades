import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('debe crear la aplicación correctamente', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('debe renderizar el título del instrumento', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Conversor de Unidades');
  });

  it('debe inicializar con distancia (m -> yd) y calcular correctamente', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app.category()).toBe('distancia');
    expect(app.fromUnitId()).toBe('m');
    expect(app.toUnitId()).toBe('yd');
    expect(app.convertedValue()).toBeTruthy();
  });

  it('debe intercambiar unidades al invocar onSwapUnits()', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    const initialFrom = app.fromUnitId();
    const initialTo = app.toUnitId();

    app.onSwapUnits();

    expect(app.fromUnitId()).toBe(initialTo);
    expect(app.toUnitId()).toBe(initialFrom);
  });

  it('debe convertir un valor negativo a positivo al cambiar de temperatura a distancia', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.category.set('temperatura');
    app.inputValue.set('-15');

    app.onCategoryChange('distancia');

    expect(app.category()).toBe('distancia');
    expect(app.inputValue()).toBe('15');
    expect(app.isValid()).toBe(true);
  });
});
