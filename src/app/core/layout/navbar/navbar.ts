import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav
      class="flex items-center justify-between bg-surface px-4 py-3 shadow-card"
    >
      <span class="font-semibold text-ink">navbar works</span>
    </nav>
  `,
})
export class Navbar {}
