// src/app/layouts/main-layout/main-layout.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header style="background:#2c3e50; color:white; padding:1rem; text-align:center;">
      <h2>🔥 Hackaton - Sistema Dinámico</h2>
    </header>
    <main style="min-height:80vh;">
      <router-outlet />
    </main>
  `
})
export class MainLayoutComponent {}