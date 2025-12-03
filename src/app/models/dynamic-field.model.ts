// src/app/models/dynamic-field.model.ts
export interface DynamicField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'textarea' | 'boolean';
  required?: boolean;
}