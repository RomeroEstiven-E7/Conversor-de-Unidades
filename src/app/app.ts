import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { UnitInputComponent } from './components/unit-input/unit-input';
import { UnitResultComponent } from './components/unit-result/unit-result';
import { UnitCategory } from './models/unit.model';
import { UnitConverterService } from './services/unit-converter.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UnitResultComponent, UnitInputComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly converterService = inject(UnitConverterService);

  readonly title = 'Conversor de Unidades';

  // Estado reactivo principal gestionado mediante Angular Signals
  readonly category = signal<UnitCategory>('distancia');
  readonly fromUnitId = signal<string>('m');
  readonly toUnitId = signal<string>('yd');
  readonly inputValue = signal<string>('1');

  // Catálogo y unidades disponibles según la categoría seleccionada
  readonly categories = computed(() => this.converterService.getCategories());
  readonly availableUnits = computed(() =>
    this.converterService.getUnitsByCategory(this.category())
  );

  // Definición de las unidades seleccionadas (origen y destino)
  readonly fromUnit = computed(
    () => this.converterService.getUnitById(this.fromUnitId()) ?? null
  );
  readonly toUnit = computed(
    () => this.converterService.getUnitById(this.toUnitId()) ?? null
  );

  // Cálculo reactivo de la conversión
  readonly conversionResult = computed(() =>
    this.converterService.convert(
      this.inputValue(),
      this.fromUnitId(),
      this.toUnitId()
    )
  );

  // Signals derivados para Property Binding explícito hacia los hijos
  readonly convertedValue = computed(
    () => this.conversionResult().formattedResult
  );
  readonly isValid = computed(() => this.conversionResult().isValid);
  readonly errorMessage = computed(() => this.conversionResult().errorMessage);

  // Coordinación de eventos emitidos por UnitInputComponent
  onCategoryChange(newCategory: UnitCategory): void {
    this.category.set(newCategory);
    const catConfig = this.categories().find((c) => c.id === newCategory);
    if (catConfig) {
      this.fromUnitId.set(catConfig.defaultFromId);
      this.toUnitId.set(catConfig.defaultToId);
    }
    // Si la nueva magnitud no admite negativos y el valor actual es negativo, convertir a positivo
    if (newCategory !== 'temperatura' && this.inputValue().startsWith('-')) {
      const positiveValue = this.inputValue().replace(/^-+/, '');
      this.inputValue.set(positiveValue || '0');
    }
  }

  onFromUnitChange(unitId: string): void {
    this.fromUnitId.set(unitId);
  }

  onToUnitChange(unitId: string): void {
    this.toUnitId.set(unitId);
  }

  onInputValueChange(val: string): void {
    this.inputValue.set(val);
  }

  onSwapUnits(): void {
    const currentFrom = this.fromUnitId();
    const currentTo = this.toUnitId();
    this.fromUnitId.set(currentTo);
    this.toUnitId.set(currentFrom);
  }
}
