import { Component, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Feature1Component } from '@mfe1/features';
import { Feature2Component } from '@mfe2/features';

@Component({
  imports: [RouterModule, Feature1Component, Feature2Component],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'shell';

  @ViewChild(Feature1Component) mfe1Component!: Feature1Component;
  @ViewChild(Feature2Component) mfe2Component!: Feature2Component;

  handleMfe1Event(event: { counter: number }) {
    console.log('Event from MFE1:', event);
    alert(`Counter from MFE1: ${event.counter}`);
  }

  handleTodosChanged(stats: { total: number; active: number; completed: number }) {
    console.log('TODO stats from MFE2:', stats);
  }

  // MFE1 Control Methods
  resetMfe1Counter() {
    this.mfe1Component.reset();
  }

  setMfe1CounterTo10() {
    this.mfe1Component.setCounter(10);
  }

  incrementMfe1By5() {
    this.mfe1Component.incrementBy(5);
  }

  getMfe1CounterValue() {
    const value = this.mfe1Component.getCounter();
    alert(`Current MFE1 counter value: ${value}`);
  }

  // MFE2 Control Methods
  addQuickTodo() {
    const todos = [
      'Review code changes',
      'Update documentation',
      'Run tests',
      'Prepare demo',
      'Schedule meeting'
    ];
    const randomTodo = todos[Math.floor(Math.random() * todos.length)];
    this.mfe2Component.addTodoFromExternal(randomTodo);
  }

  completeAllTodos() {
    this.mfe2Component.completeAllTodos();
  }

  uncompleteAllTodos() {
    this.mfe2Component.uncompleteAllTodos();
  }

  clearAllTodos() {
    if (confirm('Are you sure you want to clear all todos?')) {
      this.mfe2Component.clearAllTodos();
    }
  }

  showTodosStats() {
    const stats = this.mfe2Component.getTodosCount();
    alert(`TODO Stats:\n- Total: ${stats.total}\n- Active: ${stats.active}\n- Completed: ${stats.completed}`);
  }
}
