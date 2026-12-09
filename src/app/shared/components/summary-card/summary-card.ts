import { Component, computed, input } from '@angular/core';
import { SummaryTone } from '../../../models/summary-stat.model';
import { cn } from '../../utils/cn';

const CARD_BASE =
  'flex h-50 w-full items-start justify-between rounded-card border border-l-4 border-line bg-surface p-5 shadow-sm';

const TONE_STYLES: Record<SummaryTone, { accent: string; tile: string }> = {
  active: {
    accent: 'border-l-amber-500',
    tile: 'bg-amber-50 text-amber-600',
  },
  critical: {
    accent: 'border-l-rose-500',
    tile: 'bg-rose-50 text-rose-600',
  },
  stable: {
    accent: 'border-l-teal-500',
    tile: 'bg-teal-50 text-teal-600',
  },
};

@Component({
  selector: 'app-summary-card',
  template: `
    <div [class]="cardClass()">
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
        [class]="tileClass()"
        class="flex size-11 shrink-0 items-center justify-center rounded-lg"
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
  readonly tone = input.required<SummaryTone>();

  protected readonly cardClass = computed(() =>
    cn(CARD_BASE, TONE_STYLES[this.tone()].accent)
  );

  protected readonly tileClass = computed(() => TONE_STYLES[this.tone()].tile);
}
