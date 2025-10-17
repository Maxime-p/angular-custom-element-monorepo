import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'mfe1-feature',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="feature-container">
      <h2>MFE1 Feature Component</h2>
      <p>Message: {{ message }}</p>
      <p>Counter: {{ counter }}</p>
      <button (click)="increment()">Increment</button>
      <button (click)="sendEvent()">Send Event</button>
    </div>
  `,

  styles: [`
    .feature-container {
      padding: 20px;
      border: 2px solid #4CAF50;
      border-radius: 8px;
      margin: 10px 0;
      background-color: #f0f9f0;
    }

    h2 {
      color: #4CAF50;
      margin-top: 0;
    }

    button {
      margin: 5px;
      padding: 8px 16px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    button:hover {
      background-color: #45a049;
    }
  `]
})
export class Feature1Component {
  @Input() message = 'Hello from MFE1';
  @Output() customEvent = new EventEmitter<{ counter: number }>();

  counter = 0;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  increment() {
    this.counter++;
    this.cdr.markForCheck();
  }

  sendEvent() {
    this.customEvent.emit({ counter: this.counter });
    this.cdr.markForCheck();
  }

  reset() {
    this.counter = 0;
    this.cdr.detectChanges();
  }

  setCounter(value: number) {
    this.counter = value;
    this.cdr.detectChanges();
  }

  incrementBy(amount: number) {
    this.counter += amount;
    this.cdr.detectChanges();
  }

  getCounter(): number {
    return this.counter;
  }
}
