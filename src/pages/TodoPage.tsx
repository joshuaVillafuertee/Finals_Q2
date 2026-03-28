import React from 'react';
import Layout from '../components/Layout';
import AddTodoForm from '../components/AddTodoForm';
import TodoList from '../components/TodoList';
import { useTodos } from '../hooks/useTodos';

const TodoPage: React.FC = () => {
  const { todos, fetchTodos } = useTodos();

  // Calculate active tasks count for Focus-Flow constraint
  const activeTasks = todos.filter(t => !t.completed).length;
  const maxActiveReached = activeTasks >= 5;

  return (
    <Layout>
      <div className="todo-page">
        <div className="page-header">
          <h1>Todo Management</h1>
          <div className="stats">
            <span className={`active-count ${maxActiveReached ? 'warning' : ''}`}>
              Active Tasks: {activeTasks}/5
            </span>
            {maxActiveReached && (
              <span className="max-warning">
                ⚠️ Maximum active tasks reached!
              </span>
            )}
          </div>
        </div>
        
        <div className="todo-section">
          <AddTodoForm onAdd={async (title) => {
            // This will be handled by the context
          }} />
          
          <div className="todo-list-container">
            <TodoList />
          </div>
        </div>

        <div className="focus-flow-info">
          <h3>Focus-Flow Constraints Active:</h3>
          <ul>
            <li>📊 Max 5 active tasks</li>
            <li>🔄 Complete in FIFO order</li>
            <li>⏰ Tasks auto-archive after 15s</li>
            <li>🔗 Blockchain integrity verified</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default TodoPage;
