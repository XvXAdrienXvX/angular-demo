import { Component, input } from '@angular/core';

@Component({
  selector: 'app-summary-card',
  template: `
    <div
      class="flex h-50 w-full flex-col items-center justify-center gap-2 rounded-card border border-line bg-surface p-4 shadow-card"
    >
      <span class="text-sm text-ink-muted">{{ label() }}</span>
      <span class="text-2xl font-bold text-ink">{{ value() }}</span>
    </div>
  `,
})
export class SummaryCard {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
}
