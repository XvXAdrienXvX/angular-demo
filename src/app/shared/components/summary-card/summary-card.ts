import { Component, input } from '@angular/core';

@Component({
  selector: 'app-summary-card',
  template: `
    <div
      class="flex h-50 w-full items-start justify-between rounded-card border border-line bg-surface p-5 shadow-sm"
    >
      <div class="flex flex-col gap-2">
        <span
          class="text-xs font-semibold tracking-wider text-ink-muted uppercase"
        >
          {{ label() }}
        </span>
        <span class="text-3xl font-semibold text-ink tabular-nums">{{
          value()
        }}</span>
      </div>
      <span
        class="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"
      >
        <i [class]="icon()" class="text-xl" aria-hidden="true"></i>
      </span>
    </div>
  `,
})
export class SummaryCard {
  readonly icon = input.required<string>();
  readonly label = input.required<string>();
  readonly value = input.required<number>();
}
