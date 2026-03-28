import React from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';

const TodoList: React.FC = () => {
  const { todos } = useTodos();

  // Fixed: Use todo.id as key instead of index
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <div className="empty-state">
          <p>No todos yet. Add one above!</p>
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
};

export default TodoList;
