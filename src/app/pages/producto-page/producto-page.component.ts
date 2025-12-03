// src/app/pages/producto-page/producto-page.component.ts
import { Component } from '@angular/core';
import { DynamicFormComponent } from '../../components/dynamic-form/dynamic-form.component';

@Component({
  selector: 'app-producto-page',
  standalone: true,
  imports: [DynamicFormComponent],
  template: `
    <h2>Nuevo Cliente</h2>
    <app-dynamic-form
      [fields]="fields"
      [data]="formData"
      (submitForm)="onSubmit($event)"
    ></app-dynamic-form>
  `
})
export class ProductoPageComponent {
  formData = { dni: '', fechaNacimiento: '', ubigeo: '150101' };
  fields = [
    { key: 'dni', label: 'DNI', type: 'text' },
    { key: 'fechaNacimiento', label: 'Fecha de nacimiento', type: 'date' },
    { key: 'ubigeo', label: 'Ubigeo', type: 'text' }
  ];

  onSubmit(data: any) {
    console.log('Guardar:', data);
  }
}