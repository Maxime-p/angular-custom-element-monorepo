import { createComponent, ComponentRef, provideZoneChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { Feature2Component } from './app/features/feature2.component';
import 'zone.js';

// Custom Element wrapper
class Mfe2FeatureElement extends HTMLElement {
  private componentRef: ComponentRef<Feature2Component> | null = null;

  static observedAttributes = ['title'];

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
        ]
      });

      this.componentRef = createComponent(Feature2Component, {
        environmentInjector: appRef.injector,
        hostElement: this
      });

      // Initialiser les inputs avec les attributs
      if (this.hasAttribute('title')) {
        this.componentRef.instance.title = this.getAttribute('title') || '';
      }

      // Attacher les outputs
      this.componentRef.instance.todosChanged.subscribe((data: any) => {
        this.dispatchEvent(new CustomEvent('todosChanged', {
          detail: data,
          bubbles: true,
          composed: true
        }));
      });

      appRef.attachView(this.componentRef.hostView);
      this.componentRef.changeDetectorRef.detectChanges();

      console.log('[MFE2] ✅ Component mounted successfully');
    } catch (error) {
      console.error('[MFE2] ❌ Error mounting component:', error);
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (this.componentRef && oldValue !== newValue) {
      if (name === 'title') {
        this.componentRef.instance.title = newValue;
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
  addTodo(todo: { text: string }) {
    if (this.componentRef) {
      this.componentRef.instance.addTodoFromExternal(todo.text);
    }
  }

  completeAll() {
    if (this.componentRef) {
      this.componentRef.instance.completeAllTodos();
    }
  }

  uncompleteAll() {
    if (this.componentRef) {
      this.componentRef.instance.uncompleteAllTodos();
    }
  }

  clearAll() {
    if (this.componentRef) {
      this.componentRef.instance.clearAllTodos();
    }
  }

  getStats() {
    if (this.componentRef) {
      return this.componentRef.instance.getTodosCount();
    }
    return undefined;
  }
}

// Enregistrer le Custom Element
if (!customElements.get('mfe2-feature')) {
  customElements.define('mfe2-feature', Mfe2FeatureElement);
  console.log('[MFE2] ✅ mfe2-feature custom element registered');
}
