import { Component, Input, OnChanges, SimpleChanges, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Habito, HabitoRequest } from '../../models/habito';

@Component({
  selector: 'app-form-habito',
  imports: [ReactiveFormsModule],
  templateUrl: './form-habito.html'
})
export class FormHabito implements OnChanges {
  @Input() habito: Habito | null = null;
  ocupado = input(false);
  salvar = output<HabitoRequest>();
  cancelar = output<void>();

  form = new FormGroup({
    descricao: new FormControl('', { nonNullable: true, validators: [
      Validators.required, Validators.pattern(/\S/), Validators.maxLength(500)
    ] }),
    metaDias: new FormControl<number | null>(null, [
      Validators.required, Validators.min(1), Validators.max(2147483647),
      control => control.value == null || Number.isInteger(control.value) ? null : { inteiro: true }
    ])
  });

  ngOnChanges(changes: SimpleChanges) {
    if (!changes['habito']) return;
    this.form.reset({ descricao: this.habito?.descricao ?? '', metaDias: this.habito?.metaDias ?? null });
  }

  enviar() {
    this.form.markAllAsTouched();
    const { descricao, metaDias } = this.form.getRawValue();
    if (this.form.valid && metaDias !== null && !this.ocupado()) {
      this.salvar.emit({ descricao: descricao.trim(), metaDias });
    }
  }
}
