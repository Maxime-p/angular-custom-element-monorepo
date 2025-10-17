import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { CustomElementLoaderService } from './services/custom-element-loader.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'host';
  mfesLoaded = false;
  loadingError: string | null = null;

  @ViewChild('mfe1Feature', { static: false }) mfe1Feature!: ElementRef;
  @ViewChild('mfe2Feature', { static: false }) mfe2Feature!: ElementRef;

  constructor(private customElementLoader: CustomElementLoaderService) {}

  async ngOnInit() {
    try {
      // Load custom elements from static server
      // In production, these would come from a CDN or static file server
      await this.customElementLoader.loadMultipleCustomElements([
        'http://localhost:4201/main.js', // MFE1
        'http://localhost:4202/main.js'  // MFE2
      ]);
      this.mfesLoaded = true;
      console.log('All custom elements loaded successfully');
    } catch (error) {
      console.error('Error loading custom elements:', error);
      this.loadingError = 'Failed to load micro-frontends. Make sure the servers are running.';
    }
  }

  handleMfe1Event(event: Event) {
    const customEvent = event as CustomEvent;
    console.log('Event from MFE1 custom element:', customEvent.detail);
    alert(`Counter from MFE1: ${customEvent.detail.counter}`);
  }

  handleTodosChanged(event: Event) {
    const customEvent = event as CustomEvent;
    console.log('TODO stats from MFE2 custom element:', customEvent.detail);
  }

  // MFE1 Controls
  resetMfe1Counter() {
    this.mfe1Feature?.nativeElement?.reset?.();
  }

  setMfe1CounterTo10() {
    this.mfe1Feature?.nativeElement?.setCounter?.(10);
  }

  incrementMfe1By5() {
    this.mfe1Feature?.nativeElement?.increment?.(5);
  }

  getMfe1CounterValue() {
    const value = this.mfe1Feature?.nativeElement?.getCounter?.();
    alert(`MFE1 Counter Value: ${value}`);
  }

  // MFE2 Controls
  addQuickTodo() {
    this.mfe2Feature?.nativeElement?.addTodo?.({ text: `Task ${Math.floor(Math.random() * 1000)}` });
  }

  completeAllTodos() {
    this.mfe2Feature?.nativeElement?.completeAll?.();
  }

  uncompleteAllTodos() {
    this.mfe2Feature?.nativeElement?.uncompleteAll?.();
  }

  clearAllTodos() {
    this.mfe2Feature?.nativeElement?.clearAll?.();
  }

  showTodosStats() {
    const stats = this.mfe2Feature?.nativeElement?.getStats?.();
    alert(`MFE2 Todos Stats: ${JSON.stringify(stats)}`);
  }
}
