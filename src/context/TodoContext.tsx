import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Todo } from '../types/todo';

interface TodoContextType {
  todos: Todo[];
  fetchTodos: () => Promise<void>;
  addTodo: (title: string) => Promise<void>;
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  chainValid: boolean;
  verifyChain: () => Promise<void>;
  maxActiveWarning: string | null;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

const API_BASE = 'http://localhost:5211/api/todos';

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [chainValid, setChainValid] = useState(true);
  const [maxActiveWarning, setMaxActiveWarning] = useState<string | null>(null);

  // Fetch todos from backend
  const fetchTodos = async () => {
    try {
      const res = await fetch(API_BASE);
      if (res.ok) {
        const data = await res.json();
        setTodos(data);
      }
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    }
  };

  // Verify blockchain integrity
  const verifyChain = async () => {
    try {
      const res = await fetch(`${API_BASE}/verify`);
      const isValid = await res.text();
      setChainValid(isValid === 'Chain Valid');
    } catch (error) {
      console.error('Failed to verify chain:', error);
      setChainValid(false);
    }
  };

  // Add new todo
  const addTodo = async (title: string) => {
    try {
      const res = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, completed: false }),
      });

      if (res.ok) {
        await fetchTodos(); // Re-fetch to get updated data
        setMaxActiveWarning(null);
      } else {
        const error = await res.json();
        if (error.error?.includes('Maximum')) {
          setMaxActiveWarning(error.error);
        }
      }
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  };

  // Update existing todo
  const updateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });

      if (res.ok) {
        await fetchTodos(); // Re-fetch to get updated data
        setMaxActiveWarning(null);
      } else {
        const error = await res.json();
        if (error.error) {
          alert(error.error);
        }
      }
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  // Delete todo
  const deleteTodo = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        await fetchTodos(); // Re-fetch to get updated data
      }
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  // Initial fetch and periodic verification
  useEffect(() => {
    fetchTodos();
    verifyChain();

    const interval = setInterval(() => {
      fetchTodos();
      verifyChain();
    }, 5000); // Verify every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <TodoContext.Provider value={{
      todos,
      fetchTodos,
      addTodo,
      updateTodo,
      deleteTodo,
      chainValid,
      verifyChain,
      maxActiveWarning,
    }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within TodoProvider');
  }
  return context;
};
