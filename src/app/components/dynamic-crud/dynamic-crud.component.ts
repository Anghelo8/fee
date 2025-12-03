// src/app/components/dynamic-crud/dynamic-crud.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { DynamicService } from '../../services/dynamic.service';

@Component({
  selector: 'app-dynamic-crud',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './dynamic-crud.component.html'
})
export class DynamicCrudComponent implements OnInit {
  private router = inject(Router);
  private service = inject(DynamicService);

  // Configuración para tu entidad
  entityName = 'productos';
  entityLabel = 'Producto';
  fields = [
    { key: 'dni', label: 'DNI', type: 'text' },
    { key: 'fechaNacimiento', label: 'Fecha de nacimiento', type: 'date' },
    { key: 'ubigeo', label: 'Ubigeo', type: 'text' }
  ];

  items: any[] = [];
  currentItem: any = {};
  isEditing = false;
  isCreating = false;

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.service.getAll(this.entityName).subscribe(data => {
      this.items = data;
      this.isEditing = false;
      this.isCreating = false;
    });
  }

  startCreate() {
    this.currentItem = { ubigeo: '150101' }; // valor por defecto
    this.isCreating = true;
  }

  startEdit(item: any) {
    this.currentItem = { ...item };
    this.isEditing = true;
  }

  onSave() {
    if (this.isEditing) {
      this.service.update(this.entityName, this.currentItem.id, this.currentItem).subscribe(() => {
        this.loadItems();
      });
    } else {
      this.service.create(this.entityName, this.currentItem).subscribe(() => {
        this.loadItems();
      });
    }
  }

  onDelete(item: any) {
    if (confirm(`¿Eliminar DNI "${item.dni}"?`)) {
      this.service.delete(this.entityName, item.id).subscribe(() => {
        this.loadItems();
      });
    }
  }

  onRestore(item: any) {
    this.service.restore(this.entityName, item.id).subscribe(() => {
      this.loadItems();
    });
  }

  onCancel() {
    this.loadItems();
  }
}