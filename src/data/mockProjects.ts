// Mock data for AI-generated projects

export interface ProjectData {
  name: string;
  description: string;
  framework: string;
  files: Array<{
    name: string;
    content: string;
    language: string;
  }>;
  explanation: Array<{
    file: string;
    lines: Array<{
      line: number;
      code: string;
      explanation: string;
    }>;
  }>;
}

export const generateMockProject = (prompt: string): ProjectData => {
  // Simple prompt analysis for different project types
  const isTodo = prompt.toLowerCase().includes('todo') || prompt.toLowerCase().includes('task');
  const isWeather = prompt.toLowerCase().includes('weather');
  const isPortfolio = prompt.toLowerCase().includes('portfolio') || prompt.toLowerCase().includes('personal');
  const isChat = prompt.toLowerCase().includes('chat') || prompt.toLowerCase().includes('message');

  if (isTodo) {
    return {
      name: "React Todo App",
      description: "A modern todo application with drag & drop functionality and local storage",
      framework: "React + TypeScript",
      files: [
        {
          name: "App.tsx",
          language: "typescript",
          content: `import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import './App.css';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>✅ Todo App</h1>
        <p>Stay organized with your tasks</p>
      </header>
      
      <main className="app-main">
        <AddTodo onAdd={addTodo} />
        
        <div className="filters">
          {['all', 'active', 'completed'].map(filterType => (
            <button
              key={filterType}
              className={\`filter-btn \${filter === filterType ? 'active' : ''}\`}
              onClick={() => setFilter(filterType as any)}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>
        
        <TodoList 
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
        
        <footer className="app-footer">
          <p>{todos.filter(t => !t.completed).length} items left</p>
        </footer>
      </main>
    </div>
  );
}

export default App;`
        },
        {
          name: "components/TodoList.tsx",
          language: "typescript",
          content: `import React from 'react';
import TodoItem from './TodoItem';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>🎉 All done! Add a new task to get started.</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => onToggle(todo.id)}
          onDelete={() => onDelete(todo.id)}
        />
      ))}
    </div>
  );
};

export default TodoList;`
        },
        {
          name: "components/TodoItem.tsx",
          language: "typescript",
          content: `import React from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={\`todo-item \${todo.completed ? 'completed' : ''}\`}>
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
        />
        <span className="checkmark"></span>
      </label>
      
      <span className="todo-text">{todo.text}</span>
      
      <button
        className="delete-btn"
        onClick={onDelete}
        aria-label="Delete todo"
      >
        🗑️
      </button>
    </div>
  );
};

export default TodoItem;`
        },
        {
          name: "components/AddTodo.tsx",
          language: "typescript",
          content: `import React, { useState } from 'react';

interface AddTodoProps {
  onAdd: (text: string) => void;
}

const AddTodo: React.FC<AddTodoProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form className="add-todo" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="add-todo-input"
        autoFocus
      />
      <button type="submit" className="add-todo-btn">
        Add Task
      </button>
    </form>
  );
};

export default AddTodo;`
        },
        {
          name: "App.css",
          language: "css",
          content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  color: #333;
}

.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

.app-header {
  text-align: center;
  margin-bottom: 2rem;
  color: white;
}

.app-header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.app-header p {
  opacity: 0.9;
  font-size: 1.1rem;
}

.app-main {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  overflow: hidden;
}

.add-todo {
  display: flex;
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.add-todo-input {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.add-todo-input:focus {
  border-color: #667eea;
}

.add-todo-btn {
  margin-left: 0.75rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.add-todo-btn:hover {
  background: #5a6fd8;
}

.filters {
  display: flex;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  gap: 0.5rem;
}

.filter-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #e2e8f0;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn:hover {
  background: #f8fafc;
}

.filter-btn.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.todo-list {
  max-height: 400px;
  overflow-y: auto;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  transition: background 0.2s;
}

.todo-item:hover {
  background: #f8fafc;
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-checkbox {
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-right: 1rem;
}

.todo-checkbox input {
  display: none;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #e2e8f0;
  border-radius: 4px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.todo-checkbox input:checked + .checkmark {
  background: #667eea;
  border-color: #667eea;
}

.todo-checkbox input:checked + .checkmark::after {
  content: '✓';
  color: white;
  font-weight: bold;
}

.todo-text {
  flex: 1;
  font-size: 1rem;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.2s;
}

.delete-btn:hover {
  opacity: 1;
}

.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  color: #64748b;
}

.app-footer {
  padding: 1rem 1.5rem;
  text-align: center;
  color: #64748b;
  font-size: 0.9rem;
}`
        }
      ],
      explanation: [
        {
          file: "App.tsx",
          lines: [
            {
              line: 8,
              code: "const [todos, setTodos] = useState<Todo[]>([]);",
              explanation: "This creates a state variable 'todos' using React's useState hook. The array will store all todo items, with each item following the Todo interface structure (id, text, completed, createdAt)."
            },
            {
              line: 11,
              code: "useEffect(() => { const savedTodos = localStorage.getItem('todos'); }, []);",
              explanation: "This useEffect runs once when the component mounts (empty dependency array). It checks localStorage for previously saved todos and loads them into state, providing persistence across browser sessions."
            },
            {
              line: 17,
              code: "localStorage.setItem('todos', JSON.stringify(todos));",
              explanation: "This useEffect runs whenever the 'todos' state changes. It automatically saves the current todos array to localStorage as a JSON string, ensuring data persists between sessions."
            },
            {
              line: 21,
              code: "const newTodo: Todo = { id: Date.now(), text, completed: false, createdAt: new Date() };",
              explanation: "Creates a new todo object with a unique ID (using timestamp), the provided text, default uncompleted status, and current timestamp. This ensures each todo has all required properties."
            }
          ]
        },
        {
          file: "components/TodoItem.tsx",
          lines: [
            {
              line: 18,
              code: "<div className={`todo-item ${todo.completed ? 'completed' : ''}`}>",
              explanation: "Uses template literals to conditionally apply CSS classes. When a todo is completed, it adds the 'completed' class which applies different styling (like opacity and strikethrough)."
            },
            {
              line: 20,
              code: "<input type=\"checkbox\" checked={todo.completed} onChange={onToggle} />",
              explanation: "A controlled checkbox input where the checked state is determined by the todo.completed property. When clicked, it calls the onToggle function passed down from the parent component."
            }
          ]
        }
      ]
    };
  }

  if (isWeather) {
    return {
      name: "Weather Dashboard",
      description: "A beautiful weather app with charts, animations, and location-based forecasts",
      framework: "React + TypeScript + Charts",
      files: [
        {
          name: "App.tsx",
          language: "typescript", 
          content: `import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';
import ForecastChart from './components/ForecastChart';
import LocationSearch from './components/LocationSearch';
import './App.css';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('New York');

  const mockWeatherData: WeatherData = {
    location: location,
    temperature: 22,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    icon: '⛅'
  };

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setWeather(mockWeatherData);
      setLoading(false);
    }, 1000);
  }, [location]);

  const handleLocationChange = (newLocation: string) => {
    setLocation(newLocation);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌤️ Weather Dashboard</h1>
        <LocationSearch onLocationChange={handleLocationChange} />
      </header>
      
      <main className="app-main">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Getting weather data...</p>
          </div>
        ) : weather ? (
          <>
            <WeatherCard weather={weather} />
            <ForecastChart />
          </>
        ) : (
          <div className="error">Unable to load weather data</div>
        )}
      </main>
    </div>
  );
}

export default App;`
        }
      ],
      explanation: [
        {
          file: "App.tsx",
          lines: [
            {
              line: 15,
              code: "const [weather, setWeather] = useState<WeatherData | null>(null);",
              explanation: "Creates state for weather data that can either be a WeatherData object or null (when no data is loaded yet). TypeScript ensures type safety for the weather object properties."
            },
            {
              line: 29,
              code: "setTimeout(() => { setWeather(mockWeatherData); setLoading(false); }, 1000);",
              explanation: "Simulates an API call delay using setTimeout. In a real app, this would be replaced with an actual weather API call using fetch() or axios to get live weather data."
            }
          ]
        }
      ]
    };
  }

  // Default generic project for other prompts
  return {
    name: "Modern React App",
    description: "A clean, modern React application with TypeScript and beautiful UI components",
    framework: "React + TypeScript + CSS",
    files: [
      {
        name: "App.tsx",
        language: "typescript",
        content: `import React, { useState } from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="app">
      <Header 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      <MainContent section={activeSection} />
      <Footer />
    </div>
  );
}

export default App;`
      },
      {
        name: "components/Header.tsx",
        language: "typescript",
        content: `import React from 'react';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, onSectionChange }) => {
  const sections = ['home', 'about', 'services', 'contact'];

  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">✨ MyApp</h1>
        <nav className="nav">
          {sections.map(section => (
            <button
              key={section}
              className={\`nav-btn \${activeSection === section ? 'active' : ''}\`}
              onClick={() => onSectionChange(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;`
      }
    ],
    explanation: [
      {
        file: "App.tsx", 
        lines: [
          {
            line: 7,
            code: "const [activeSection, setActiveSection] = useState('home');",
            explanation: "Creates state to track which section of the app is currently active, defaulting to 'home'. This controls what content is displayed in the main area."
          }
        ]
      }
    ]
  };
};