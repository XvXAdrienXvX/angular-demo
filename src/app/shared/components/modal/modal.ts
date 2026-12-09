import { Component, input, output } from '@angular/core';

let nextModalId = 0;

@Component({
  selector: 'app-modal',
  host: {
    '(document:keydown.escape)': 'close()',
  },
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-ink/40"
          aria-hidden="true"
          (click)="close()"
        ></div>
        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="titleId"
          class="relative flex max-h-[85dvh] w-full max-w-2xl flex-col rounded-card border border-line bg-surface shadow-lg"
        >
          <header
            class="flex items-center justify-between gap-4 border-b border-line px-6 py-4"
          >
            <h2 [id]="titleId" class="text-base font-semibold text-ink">
              {{ title() }}
            </h2>
            <button
              type="button"
              aria-label="Close"
              class="flex size-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-page hover:text-ink focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none"
              (click)="close()"
            >
              <i class="pi pi-times" aria-hidden="true"></i>
            </button>
          </header>
          <div class="overflow-y-auto p-6">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
})
export class Modal {
  readonly open = input(false);
  readonly title = input.required<string>();
  readonly closed = output<void>();

  protected readonly titleId = `modal-title-${nextModalId++}`;

  protected close(): void {
    if (this.open()) {
      this.closed.emit();
    }
  }
}
