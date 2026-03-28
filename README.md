# Finals_Q2 - Todo Management System Frontend

## Overview

This is the React frontend for the Todo Management System, built as part of Phase 2 finals. It demonstrates modern React patterns with TypeScript, routing, context management, and integration with a .NET Core backend.

## Setup and Execution Instructions

### Prerequisites
- Node.js 18+ installed
- Finals_Q1 backend running on `http://localhost:5211`

### Installation
```bash
# Clone the repository
git clone https://github.com/joshuaVillafuertee/Finals_Q2.git
cd Finals_Q2

# Install dependencies
npm install

# Start development server
npm run dev
```

### Running the Application
1. Start the Finals_Q1 backend first: `dotnet run` (runs on port 5211)
2. Start the frontend: `npm run dev` (runs on port 5173)
3. Open `http://localhost:5173` in your browser

## Architectural Patterns Used

### 1. **Component-Based Architecture**
- Modular, reusable components
- Single Responsibility Principle
- Props-driven composition

### 2. **Context API for State Management**
- `TodoProvider` for global todo state
- `ThemeProvider` for global theme state
- Custom hooks (`useTodos`, `useTheme`) for encapsulation

### 3. **React Router for Navigation**
- Declarative routing with `BrowserRouter`
- Route-based component loading
- Programmatic navigation after CRUD operations

### 4. **Form Management with React Hook Form**
- Controlled form inputs
- Validation and error handling
- Optimized re-renders

### 5. **API Integration Pattern**
- Axios for HTTP requests
- Optimistic updates with error handling
- Synchronization with backend state

### 6. **Responsive Design**
- Mobile-first CSS approach
- Flexible grid layouts
- Adaptive navigation

## Technical Debt Fixes

### Fixed Issues:

#### 1. **Defective Filter Logic (ID vs Title mismatch)**
```typescript
// Before (Buggy)
setTodos(prev => prev.filter(t => t.title !== id));

// After (Fixed)
setTodos(prev => prev.filter(t => t.id !== id));
```

#### 2. **Defective Update Logic (Filter used instead of Map)**
```typescript
// Before (Buggy)
const updated = todos.filter(t => t.id === id ? { ...t, ...updates } : t);

// After (Fixed)
const updated = todos.map(t => t.id === id ? { ...t, ...updates } : t);
```

#### 3. **Defective Reconciliation (Index used as key)**
```typescript
// Before (Buggy)
{todos.map((t, index) => <li key={index}>{t.title}</li>)}

// After (Fixed)
{todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)}
```

## Bonus Features Implemented

### Focus-Flow Constraints (Challenge A)
- **High-Pressure**: Maximum 5 active tasks with visual warnings
- **Sequential Integrity**: FIFO completion order enforced
- **Shadow Archive**: Completed tasks auto-removed after 15 seconds

### Blockchain-Style Immutability (Challenge B)
- **Chain Verification**: Real-time integrity checking
- **Visual Alerts**: Prominent warnings for tampered data
- **Hash Display**: Show blockchain hashes in UI

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Hook Form** - Form management
- **Axios** - HTTP client
- **CSS3** - Styling with custom properties

## Features

### Core Functionality
- Create, Read, Update, Delete todos
- Real-time synchronization with backend
- Immutable state updates
- Form validation and error handling

### User Experience
- Dark/Light theme toggle
- Responsive design
- Loading states and error messages
- Smooth animations and transitions

### Advanced Features
- Blockchain integrity verification
- Focus-Flow productivity constraints
- Real-time chain validation
- Visual feedback for all operations

## API Integration

The frontend integrates with the Finals_Q1 backend at `http://localhost:5211/api/todos`:

- `GET /api/todos` - Fetch all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/{id}` - Update existing todo
- `DELETE /api/todos/{id}` - Delete todo
- `GET /api/todos/verify` - Verify blockchain integrity

## Responsive Design

- Mobile-first approach
- Breakpoints at 768px
- Adaptive layouts for all screen sizes
- Touch-friendly interface elements

## Deployment

The application is ready for deployment to any static hosting service:

```bash
# Build for production
npm run build

# Deploy the dist/ folder
```

## Development Notes

- All state updates are immutable
- Error boundaries implemented for graceful failures
- Performance optimizations with React.memo where appropriate
- Accessibility considerations with ARIA labels and semantic HTML

---

**Repository**: https://github.com/joshuaVillafuertee/Finals_Q2  
**Backend**: https://github.com/joshuaVillafuertee/Finals_Q1  
**Live Demo**: Available when both frontend and backend are running
