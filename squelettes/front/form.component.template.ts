import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: '__prefixe__-__entite__-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>
        __Titre__
        <input formControlName="label" />
      </label>
      <button type="submit" [disabled]="form.invalid">Enregistrer</button>
    </form>
  `,
})
export class __Entite__FormComponent {
  private readonly fb = inject(FormBuilder);
  readonly submitted = output<{ label: string }>();

  protected readonly form = this.fb.nonNullable.group({
    label: ['', [Validators.required, Validators.maxLength(100)]],
  });

  protected submit(): void {
    if (this.form.invalid) return;
    this.submitted.emit(this.form.getRawValue());
  }
}
