import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTodos } from '../hooks/useTodos';

interface AddTodoFormProps {
  onAdd: (title: string) => void;
}

const AddTodoForm: React.FC<AddTodoFormProps> = ({ onAdd }) => {
  const { addTodo, maxActiveWarning } = useTodos();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ title: string }>();

  const onSubmit = async (data: { title: string }) => {
    await addTodo(data.title);
    reset();
  };

  return (
    <div className="add-todo-form">
      {maxActiveWarning && (
        <div className="warning-message">
          ⚠️ {maxActiveWarning}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Add a new todo..."
            {...register('title', { 
              required: 'Title is required',
              minLength: { value: 1, message: 'Title must be at least 1 character' }
            })}
            className={`form-input ${errors.title ? 'error' : ''}`}
          />
          {errors.title && (
            <span className="error-message">{errors.title.message}</span>
          )}
        </div>
        <button type="submit" className="btn btn-primary">
          Add Todo
        </button>
      </form>
    </div>
  );
};

export default AddTodoForm;
