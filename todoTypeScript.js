// Interface Extension
export interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
  dueDate?: Date; 
}

// TodoList Class Implementation
export class TodoList {
  // 3. Internal array keeping track of todos
  private todos: TodoItem[] = [];
  private nextId: number = 1;

  /* Adds a new todo item with an optional due date. */
  public addTodo(task: string, dueDate?: Date): void {
    if (!task || task.trim() === "") {
      throw new Error("Task description cannot be empty.");
    }

    const newTodo: TodoItem = {
      id: this.nextId++,
      task: task.trim(),
      completed: false,
      ...(dueDate && { dueDate }), // Only adds dueDate property if provided
    };

    this.todos.push(newTodo);
  }

  /**
   * Marks a specific todo item as completed.
   */
  public completeTodo(id: number): void {
    const todo = this.findTodoById(id);
    todo.completed = true;
  }

  /**
   * Removes a specific todo item from the list.
   */
  public removeTodo(id: number): void {
    const index = this.todos.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new Error(`Todo with ID ${id} not found.`);
    }
    this.todos.splice(index, 1);
  }

  /**
   * Returns a shallow copy of all todo items.
   */
  public listTodos(): TodoItem[] {
    return [...this.todos];
  }

  /**
   * 4. Filters todos by their completed status.
   */
  public filterTodos(completed: boolean): TodoItem[] {
    return this.todos.filter((todo) => todo.completed === completed);
  }

  /**
   * 5. Updates the task description of an existing todo item.
   */
  public updateTaskDescription(id: number, newTask: string): void {
    if (!newTask || newTask.trim() === "") {
      throw new Error("New task description cannot be empty.");
    }
    const todo = this.findTodoById(id);
    todo.task = newTask.trim();
  }

  /**
   * 6. Clears all completed todos from the list.
   */
  public clearCompleted(): void {
    this.todos = this.todos.filter((todo) => !todo.completed);
  }

  /**
   * Helper method to find a todo or throw a standardized error.
   */
  private findTodoById(id: number): TodoItem {
    const todo = this.todos.find((t) => t.id === id);
    if (!todo) {
      throw new Error(`Todo with ID ${id} not found.`);
    }
    return todo;
  }
}

