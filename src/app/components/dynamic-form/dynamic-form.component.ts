// src/app/components/dynamic-form/dynamic-form.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './dynamic-form.component.html',
  styles: [`
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.3rem; font-weight: bold; }
    .form-control {
      width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;
    }
    .btn-save {
      background: #2ecc71; color: white; border: none; padding: 0.6rem 1.2rem;
      border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: 1rem;
    }
  `]
})
export class DynamicFormComponent {
  @Input() fields: { key: string; label: string; type: string; required?: boolean }[] = [];
  @Input() data: any = {};
  @Output() submitForm = new EventEmitter<any>();

  onSubmit() {
    this.submitForm.emit(this.data);
  }
}