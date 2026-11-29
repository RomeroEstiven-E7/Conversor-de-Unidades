import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import {
  CategoryOption,
  UnitCategory,
  UnitDefinition,
} from '../../models/unit.model';

@Component({
  selector: 'app-unit-input',
  standalone: true,
  templateUrl: './unit-input.html',
  styleUrl: './unit-input.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnitInputComponent {
  // Inputs del estado reactivo
  readonly category = input.required<UnitCategory>();
  readonly fromUnitId = input.required<string>();
  readonly toUnitId = input.required<string>();
  readonly inputValue = input.required<string>();
  readonly categories = input.required<readonly CategoryOption[]>();
  readonly availableUnits = input.required<readonly UnitDefinition[]>();
  readonly isValid = input<boolean>(true);

  // Outputs nativos para comunicar cambios al contenedor
  readonly categoryChange = output<UnitCategory>();
  readonly fromUnitChange = output<string>();
  readonly toUnitChange = output<string>();
  readonly inputValueChange = output<string>();
  readonly swapUnits = output<void>();

  // Agrupación de unidades por sistema para renderizado semántico en selectores
  readonly unidadesSI = computed(() =>
    this.availableUnits().filter((u) => u.system === 'SI')
  );

  readonly unidadesImperial = computed(() =>
    this.availableUnits().filter((u) => u.system === 'Imperial')
  );

  // Mínimo permitido para el input según la categoría
  readonly minAllowed = computed(() => {
    const cat = this.category();
    if (cat === 'distancia' || cat === 'peso') {
      return 0;
    }
    // Para temperatura, depende de la unidad de origen
    const fromId = this.fromUnitId();
    if (fromId === '°C') return -273.15;
    if (fromId === 'K') return 0;
    if (fromId === '°F') return -459.67;
    return null;
  });

  onCategorySelect(cat: UnitCategory): void {
    if (cat !== this.category()) {
      this.categoryChange.emit(cat);
    }
  }

  onFromSelect(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.fromUnitChange.emit(select.value);
  }

  onToSelect(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.toUnitChange.emit(select.value);
  }

  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.inputValueChange.emit(target.value);
  }

  onSwap(): void {
    this.swapUnits.emit();
  }

  onKeypadPress(key: string): void {
    const current = this.inputValue();

    if (key === 'clear') {
      this.inputValueChange.emit('0');
      return;
    }

    if (key === 'backspace') {
      if (current.length <= 1 || (current.length === 2 && current.startsWith('-'))) {
        this.inputValueChange.emit('0');
      } else {
        this.inputValueChange.emit(current.slice(0, -1));
      }
      return;
    }

    if (key === '+/-') {
      if (current === '0' || current === '') {
        return;
      }
      if (current.startsWith('-')) {
        this.inputValueChange.emit(current.slice(1));
      } else {
        this.inputValueChange.emit('-' + current);
      }
      return;
    }

    if (key === '.') {
      if (!current.includes('.')) {
        this.inputValueChange.emit(current + '.');
      }
      return;
    }

    // Dígito 0-9
    if (/^[0-9]$/.test(key)) {
      if (current === '0') {
        this.inputValueChange.emit(key);
      } else if (current === '-0') {
        this.inputValueChange.emit('-' + key);
      } else {
        this.inputValueChange.emit(current + key);
      }
    }
  }
}
