import React, { useState } from 'react';
import { Todo } from '../types/todo';
import { useTodos } from '../hooks/useTodos';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { updateTodo, deleteTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleToggle = async () => {
    await updateTodo(todo.id, { completed: !todo.completed });
  };

  const handleDelete = async () => {
    await deleteTodo(todo.id);
  };

  const handleEdit = async () => {
    if (editTitle.trim() !== todo.title) {
      await updateTodo(todo.id, { title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        {isEditing ? (
          <div className="edit-form">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="edit-input"
            />
            <div className="edit-buttons">
              <button onClick={handleEdit} className="btn btn-success btn-sm">
                ✓
              </button>
              <button onClick={handleCancel} className="btn btn-secondary btn-sm">
                ✕
              </button>
            </div>
          </div>
        ) : (
          <>
            <span className="todo-title">{todo.title}</span>
            <div className="todo-meta">
              <small>Created: {new Date(todo.createdAt).toLocaleString()}</small>
              {todo.hash && (
                <small className="hash-info">Hash: {todo.hash.substring(0, 8)}...</small>
              )}
            </div>
          </>
        )}
      </div>
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleToggle}
              className={`btn ${todo.completed ? 'btn-secondary' : 'btn-success'}`}
            >
              {todo.completed ? '↺' : '✓'}
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-primary"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="btn btn-danger"
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
