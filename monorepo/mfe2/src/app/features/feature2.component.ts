import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'mfe2-feature',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="todo-container">
      <h2>{{ title }}</h2>

      <div class="todo-input-section">
        <input
          type="text"
          [value]="newTodoText"
          placeholder="Add a new task..."
          (input)="onInputChange($event)"
          (keydown.enter)="addTodo()"
          class="todo-input"
        />
        <button (click)="addTodo()" class="add-button">Add</button>
      </div>

      <div class="stats">
        <span>Total: {{ todos.length }}</span>
        <span>Active: {{ activeTodosCount }}</span>
        <span>Completed: {{ completedTodosCount }}</span>
      </div>

      <div class="todo-list">
        <div
          *ngFor="let todo of todos; trackBy: trackByTodoId"
          class="todo-item"
          [class.completed]="todo.completed"
        >
          <input
            type="checkbox"
            [checked]="todo.completed"
            (change)="toggleTodo(todo.id)"
            class="todo-checkbox"
          />
          <span class="todo-text">{{ todo.text }}</span>
          <button (click)="deleteTodo(todo.id)" class="delete-button">×</button>
        </div>

        <div *ngIf="todos.length === 0" class="empty-state">
          No tasks yet. Add one above!
        </div>
      </div>

      <div class="actions" *ngIf="todos.length > 0">
        <button (click)="clearCompleted()" class="clear-button" *ngIf="completedTodosCount > 0">
          Clear Completed
        </button>
      </div>
    </div>
  `,
  styles: [`
    .todo-container {
      padding: 20px;
      border: 2px solid #2196F3;
      border-radius: 8px;
      margin: 10px 0;
      background-color: #e3f2fd;
      max-width: 500px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    h2 {
      color: #2196F3;
      margin-top: 0;
      margin-bottom: 20px;
    }

    .todo-input-section {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
    }

    .todo-input {
      flex: 1;
      padding: 10px;
      border: 1px solid #2196F3;
      border-radius: 4px;
      font-size: 14px;
    }

    .todo-input:focus {
      outline: none;
      border-color: #1976D2;
      box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2);
    }

    .add-button {
      padding: 10px 20px;
      background-color: #2196F3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .add-button:hover {
      background-color: #1976D2;
    }

    .add-button:active {
      background-color: #0b7dda;
    }

    .stats {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
      font-size: 13px;
      color: #555;
    }

    .stats span {
      background-color: white;
      padding: 5px 10px;
      border-radius: 12px;
      font-weight: 500;
    }

    .todo-list {
      background-color: white;
      border-radius: 6px;
      padding: 10px;
      min-height: 100px;
      max-height: 400px;
      overflow-y: auto;
    }

    .todo-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px;
      margin-bottom: 8px;
      background-color: #f5f5f5;
      border-radius: 4px;
      transition: all 0.2s;
    }

    .todo-item:hover {
      background-color: #e8f4fd;
      transform: translateX(2px);
    }

    .todo-item.completed {
      opacity: 0.6;
    }

    .todo-item.completed .todo-text {
      text-decoration: line-through;
      color: #999;
    }

    .todo-checkbox {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }

    .todo-text {
      flex: 1;
      font-size: 14px;
      color: #333;
      word-break: break-word;
    }

    .delete-button {
      width: 28px;
      height: 28px;
      border: none;
      background-color: #f44336;
      color: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 20px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s;
    }

    .delete-button:hover {
      background-color: #d32f2f;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #999;
      font-style: italic;
    }

    .actions {
      margin-top: 15px;
      display: flex;
      justify-content: center;
    }

    .clear-button {
      padding: 8px 16px;
      background-color: #ff9800;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 13px;
      transition: background-color 0.2s;
    }

    .clear-button:hover {
      background-color: #f57c00;
    }
  `]
})
export class Feature2Component {
  @Input() title = 'TODO List - MFE2';
  @Output() todosChanged = new EventEmitter<{ total: number; active: number; completed: number }>();

  todos: Todo[] = [
    { id: 1, text: 'Learn Angular Custom Elements', completed: true },
    { id: 2, text: 'Build Micro-Frontends', completed: false },
    { id: 3, text: 'Deploy to production', completed: false }
  ];

  newTodoText = '';
  private nextId = 4;

  // Inject ChangeDetectorRef to control manual detection for OnPush
  constructor(private readonly cdr: ChangeDetectorRef) {}

  get activeTodosCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  get completedTodosCount(): number {
    return this.todos.filter(t => t.completed).length;
  }

  onInputChange(event: Event) {
    this.newTodoText = (event.target as HTMLInputElement).value;
    // ensure view updates promptly under OnPush
    this.cdr.markForCheck();
  }

  addTodo() {
    const text = this.newTodoText.trim();
    if (!text) return;

    this.todos.push({
      id: this.nextId++,
      text,
      completed: false
    });

    this.newTodoText = '';
    this.emitChanges();
    // event originated inside component; mark for check
    this.cdr.markForCheck();
  }

  toggleTodo(id: number) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.emitChanges();
      this.cdr.markForCheck();
    }
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.emitChanges();
    this.cdr.markForCheck();
  }

  clearCompleted() {
    this.todos = this.todos.filter(t => !t.completed);
    this.emitChanges();
    this.cdr.markForCheck();
  }

  trackByTodoId(index: number, todo: Todo): number {
    return todo.id;
  }

  private emitChanges() {
    this.todosChanged.emit({
      total: this.todos.length,
      active: this.activeTodosCount,
      completed: this.completedTodosCount
    });
    this.cdr.markForCheck();
  }

  // Public methods for external interaction
  addTodoFromExternal(text: string) {
    if (!text.trim()) return;
    this.todos.push({
      id: this.nextId++,
      text: text.trim(),
      completed: false
    });
    this.emitChanges();
    this.cdr.detectChanges();
  }

  completeAllTodos() {
    this.todos.forEach(todo => todo.completed = true);
    this.emitChanges();
    this.cdr.detectChanges();
  }

  uncompleteAllTodos() {
    this.todos.forEach(todo => todo.completed = false);
    this.emitChanges();
    this.cdr.detectChanges();
  }

  clearAllTodos() {
    this.todos = [];
    this.emitChanges();
    this.cdr.detectChanges();
  }

  getTodosCount(): { total: number; active: number; completed: number } {
    return {
      total: this.todos.length,
      active: this.activeTodosCount,
      completed: this.completedTodosCount
    };
  }
}
