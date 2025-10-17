import {  createComponent, ComponentRef, provideZoneChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { Feature1Component } from './app/features/feature1.component';
import 'zone.js';

// Custom Element wrapper
class Mfe1FeatureElement extends HTMLElement {
  private componentRef: ComponentRef<Feature1Component> | null = null;

  static observedAttributes = ['message'];

  connectedCallback() {
    if (!this.componentRef) {
      this.mountComponent();
    }
  }

  private async mountComponent() {
    try {
      const appRef = await createApplication({
        providers: [
          provideZoneChangeDetection({ eventCoalescing: true })
        ],
      });

      this.componentRef = createComponent(Feature1Component, {
        environmentInjector: appRef.injector,
        hostElement: this
      });

      // Initialiser les inputs avec les attributs
      if (this.hasAttribute('message')) {
        this.componentRef.instance.message = this.getAttribute('message') || '';
      }

      // Attacher les outputs
      this.componentRef.instance.customEvent.subscribe((data: any) => {
        this.dispatchEvent(new CustomEvent('customEvent', {
          detail: data,
          bubbles: true,
          composed: true
        }));
      });

      appRef.attachView(this.componentRef.hostView);
      this.componentRef.changeDetectorRef.detectChanges();

      console.log('[MFE1] ✅ Component mounted successfully');
    } catch (error) {
      console.error('[MFE1] ❌ Error mounting component:', error);
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (this.componentRef && oldValue !== newValue) {
      if (name === 'message') {
        this.componentRef.instance.message = newValue;
        this.componentRef.changeDetectorRef.detectChanges();
      }
    }
  }

  disconnectedCallback() {
    if (this.componentRef) {
      this.componentRef.destroy();
      this.componentRef = null;
    }
  }

  // Expose API for native DOM access
  reset() {
    if (this.componentRef) {
      this.componentRef.instance.reset();
    }
  }

  setCounter(val: number) {
    if (this.componentRef) {
      this.componentRef.instance.setCounter(val);
    }
  }

  increment(val: number = 1) {
    if (this.componentRef) {
      this.componentRef.instance.incrementBy(val);
    }
  }

  getCounter() {
    if (this.componentRef) {
      return this.componentRef.instance.getCounter();
    }
    return undefined;
  }
}

// Enregistrer le Custom Element
if (!customElements.get('mfe1-feature')) {
  customElements.define('mfe1-feature', Mfe1FeatureElement);
  console.log('[MFE1] ✅ mfe1-feature custom element registered');
}
