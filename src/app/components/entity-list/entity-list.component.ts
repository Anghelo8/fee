// src/app/components/entity-list/entity-list.component.ts
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { DynamicField } from '../../models/dynamic-field.model';
import { DynamicService } from './../../services/dynamic.service';

@Component({
  selector: 'app-entity-list',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './entity-list.component.html',
  styleUrls: ['./entity-list.component.css']
})
export class EntityListComponent implements OnInit {
  @Input() entityName = 'productos';
  @Input() label = 'Producto';
  @Input() plural = 'Productos';
  @Input() fields: DynamicField[] = [];

  items: any[] = [];

  constructor(
    private srv: DynamicService,
    private router: Router
  ) {}

  ngOnInit() {
    this.srv.getAll(this.entityName).subscribe(items => {
      this.items = items;
    });
  }

  onEdit(item: any) {
    this.router.navigate([`/${this.entityName}/editar`, item.id]);
  }

  onDelete(item: any) {
    if (confirm(`¿Eliminar "${item[this.fields[0]?.key || 'id']}"?`)) {
      this.srv.delete(this.entityName, item.id!).subscribe(() => this.ngOnInit());
    }
  }

  onRestore(item: any) {
    this.srv.restore(this.entityName, item.id!).subscribe(() => this.ngOnInit());
  }

  getValue(item: any, key: string): string {
    const value = item[key];
    if (key === 'activo') return value ? 'Activo' : 'Inactivo';
    return value?.toString() || '';
  }
}