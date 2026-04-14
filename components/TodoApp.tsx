'use client';

import { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import TodoFilter from './TodoFilter';

export type Priority = 'low' | 'medium' | 'high';
export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string, priority: Priority) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-100">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-purple-700 mb-2 tracking-tight">My Todos</h1>
          <p className="text-purple-400 text-lg">Stay organized, stay productive</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-purple-100">
            <div className="text-3xl font-bold text-purple-700">{todos.length}</div>
            <div className="text-sm text-gray-500 mt-1">Total</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-purple-100">
            <div className="text-3xl font-bold text-blue-500">{activeCount}</div>
            <div className="text-sm text-gray-500 mt-1">Active</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm border border-purple-100">
            <div className="text-3xl font-bold text-green-500">{completedCount}</div>
            <div className="text-sm text-gray-500 mt-1">Completed</div>
          </div>
        </div>

        {/* Input */}
        <div className="mb-6">
          <TodoInput onAdd={addTodo} />
        </div>

        {/* Filter */}
        <div className="mb-4">
          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
            onClearCompleted={clearCompleted}
            completedCount={completedCount}
          />
        </div>

        {/* List */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {filteredTodos.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">✅</div>
            <p className="text-gray-400 text-lg">
              {filter === 'completed'
                ? 'No completed tasks yet'
                : filter === 'active'
                ? 'No active tasks — great job!'
                : 'Add your first task above!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
