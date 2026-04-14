'use client';

import { useState } from 'react';
import { Todo } from './TodoApp';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

const priorityConfig = {
  low: { dot: 'bg-green-400', badge: 'bg-green-100 text-green-700', label: 'Low' },
  medium: { dot: 'bg-yellow-400', badge: 'bg-yellow-100 text-yellow-700', label: 'Medium' },
  high: { dot: 'bg-red-400', badge: 'bg-red-100 text-red-700', label: 'High' },
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = editText.trim();
    if (!trimmed) return;
    onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const config = priorityConfig[todo.priority];

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border transition-all duration-200 ${
        todo.completed
          ? 'border-gray-100 opacity-70'
          : 'border-purple-100 hover:shadow-md hover:border-purple-200'
      }`}
    >
      {isEditing ? (
        <form onSubmit={handleEditSubmit} className="flex items-center gap-3 p-4">
          <input
            type="text"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            autoFocus
            className="flex-1 px-3 py-2 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300 text-gray-700 text-base"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            Save
          </button>
          <button
            type="button"
            onClick={handleEditCancel}
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </form>
      ) : (
        <div className="flex items-center gap-3 p-4">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(todo.id)}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
              todo.completed
                ? 'bg-purple-500 border-purple-500'
                : 'border-gray-300 hover:border-purple-400'
            }`}
          >
            {todo.completed && (
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          {/* Priority dot */}
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${config.dot}`} />

          {/* Text */}
          <span
            className={`flex-1 text-base transition-all ${
              todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
            }`}
          >
            {todo.text}
          </span>

          {/* Priority badge */}
          <span className={`text-xs px-2 py-1 rounded-lg font-medium ${config.badge}`}>
            {config.label}
          </span>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-2">
            {!todo.completed && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-400 hover:text-purple-500 hover:bg-purple-50 rounded-lg transition-colors"
                title="Edit"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
            )}
            <button
              onClick={() => onDelete(todo.id)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
