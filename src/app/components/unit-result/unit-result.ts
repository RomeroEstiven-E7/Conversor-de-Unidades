import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { UnitDefinition } from '../../models/unit.model';

@Component({
  selector: 'app-unit-result',
  standalone: true,
  templateUrl: './unit-result.html',
  styleUrl: './unit-result.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnitResultComponent {
  readonly result = input.required<string>();
  readonly fromUnit = input<UnitDefinition | null>(null);
  readonly toUnit = input<UnitDefinition | null>(null);
  readonly errorMessage = input<string | null>(null);
  readonly isValid = input<boolean>(true);
  readonly inputValue = input<string>('0');
}
