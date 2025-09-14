// OpenAI API Configuration
import dotenv from "dotenv";
dotenv.config();
let OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = process.env.OPENAI_API_URL;

// Function to update API key from user input
export const setApiKey = (apiKey: string) => {
  OPENAI_API_KEY = apiKey;
};

// Types
export interface AICodeRequest {
  prompt: string;
  framework?: string;
  complexity?: 'beginner' | 'intermediate' | 'advanced';
}

export interface AICodeResponse {
  name: string;
  description: string;
  framework: string;
  files: {
    name: string;
    language: string;
    content: string;
  }[];
}

// AI Code Generation Service
export const generateCodeWithAI = async (request: AICodeRequest): Promise<AICodeResponse> => {
  console.log('Starting AI code generation for prompt:', request.prompt);
  
  try {
    const systemPrompt = `You are an expert full-stack developer. Generate a complete, comprehensive React project based on the user's request. Create ALL necessary files for a production-ready application.

IMPORTANT: Return ONLY a valid JSON object with this exact structure:
{
  "name": "Project Name",
  "description": "Brief description",
  "framework": "React + TypeScript",
  "files": [
    {
      "name": "App.tsx",
      "language": "typescript", 
      "content": "complete React component code here"
    },
    {
      "name": "App.css",
      "language": "css",
      "content": "complete CSS styles here"
    },
    {
      "name": "components/ComponentName.tsx",
      "language": "typescript",
      "content": "additional component code if needed"
    },
    {
      "name": "utils/helpers.ts",
      "language": "typescript", 
      "content": "utility functions if needed"
    },
    {
      "name": "types/index.ts",
      "language": "typescript",
      "content": "TypeScript type definitions"
    }
  ]
}

Requirements:
1. Generate COMPLETE, production-ready code for the entire project
2. Create ALL necessary files based on the complexity of the request:
   - Main App.tsx component
   - App.css with comprehensive styling
   - Additional components in components/ folder if needed
   - Utility functions in utils/ folder if needed
   - Type definitions in types/ folder
   - Hooks in hooks/ folder if needed
   - Context providers if state management is needed
   - API integration files if data fetching is required
3. Include ALL necessary imports and dependencies
4. Make every component fully functional and interactive
5. Include modern, beautiful, responsive CSS styling
6. Add proper error handling and loading states
7. Use TypeScript with proper type definitions
8. Include comments explaining complex logic
9. Make the code beginner-friendly but comprehensive
10. Add proper form validation if forms are involved
11. Include accessibility features (ARIA labels, keyboard navigation)
12. Add responsive design for mobile and desktop
13. Include proper state management (useState, useEffect, useContext as needed)
14. Add proper event handling and user interactions
15. Include data persistence (localStorage) if appropriate
16. Generate realistic sample data if needed
17. Add proper CSS animations and transitions
18. Include proper component composition and reusability
19. Add proper error boundaries if complex functionality
20. Make the application immediately runnable and fully functional

Analyze the user's request: "${request.prompt}"

Based on this request, determine what type of application they want and generate ALL necessary files to make it a complete, professional application. If it's a simple request, create a comprehensive version with additional features that would make it production-ready.`;

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: request.prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenAI API Error Response:', errorData);
      throw new Error(`OpenAI API Error: ${response.status} - ${errorData}`);
    }

    const data = await response.json();
    console.log('OpenAI API Response:', data);

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response structure from OpenAI');
    }

    const content = data.choices[0].message.content.trim();
    console.log('AI Generated Content:', content);

    // Parse the JSON response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid JSON response from OpenAI');
    }

    const aiResponse = JSON.parse(jsonMatch[0]);
    return aiResponse;

  } catch (error) {
    console.error('OpenAI API Error Details:', error);
    
    // Try the API call and if it fails due to CORS, throw a proper error
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('CORS Error: Direct OpenAI API calls are blocked by browser. The API key is valid but browser security prevents the request.');
    }
    
    if (error instanceof Error && error.message.includes('401')) {
      throw new Error('Invalid API key. Please check your OpenAI API key.');
    }
    
    // Re-throw other errors
    throw error;
  }
};

// Generate example projects based on prompt keywords
export const generateExampleProject = (prompt: string): AICodeResponse => {
  const lowerPrompt = prompt.toLowerCase();
  
  // Check for calculator first (more specific)
  if (lowerPrompt.includes('calculator') || lowerPrompt.includes('calc') || lowerPrompt.includes('math')) {
    return {
      name: "Calculator App",
      description: "A functional calculator with basic arithmetic operations",
      framework: "React + TypeScript",
      files: [
        {
          name: "App.tsx",
          language: "typescript",
          content: `import React, { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+': return firstValue + secondValue;
      case '-': return firstValue - secondValue;
      case '*': return firstValue * secondValue;
      case '/': return firstValue / secondValue;
      default: return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);
    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  return (
    <div className="app">
      <div className="calculator">
        <div className="display">{display}</div>
        <div className="buttons">
          <button className="clear" onClick={clearAll}>AC</button>
          <button onClick={() => inputOperation('/')}>/</button>
          <button onClick={() => inputOperation('*')}>×</button>
          <button onClick={() => inputOperation('-')}>-</button>
          
          {[7, 8, 9].map(num => (
            <button key={num} onClick={() => inputNumber(String(num))}>{num}</button>
          ))}
          <button className="operator" onClick={() => inputOperation('+')}>+</button>
          
          {[4, 5, 6].map(num => (
            <button key={num} onClick={() => inputNumber(String(num))}>{num}</button>
          ))}
          <button className="operator" onClick={() => inputOperation('+')}>+</button>
          
          {[1, 2, 3].map(num => (
            <button key={num} onClick={() => inputNumber(String(num))}>{num}</button>
          ))}
          <button className="equals" onClick={performCalculation}>=</button>
          
          <button className="zero" onClick={() => inputNumber('0')}>0</button>
          <button onClick={() => inputNumber('.')}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;`
        },
        {
          name: "App.css",
          language: "css",
          content: `body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  background: #333;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.display {
  background: #000;
  color: white;
  font-size: 2rem;
  text-align: right;
  padding: 20px;
  margin-bottom: 10px;
  border-radius: 5px;
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  padding: 20px;
  font-size: 1.2rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  background: #666;
  color: white;
  transition: background 0.2s;
}

button:hover {
  background: #777;
}

.clear {
  background: #a6a6a6;
  color: #000;
}

.operator {
  background: #ff9500;
}

.equals {
  background: #ff9500;
}

.zero {
  grid-column: span 2;
}`
        }
      ]
    };
  }
  
  // Check for todo/task apps
  if (lowerPrompt.includes('todo') || lowerPrompt.includes('task') || lowerPrompt.includes('list')) {
    return {
      name: "Todo List App",
      description: "A modern todo application with add, delete, and toggle functionality",
      framework: "React + TypeScript",
      files: [
        {
          name: "App.tsx",
          language: "typescript",
          content: `import React, { useState } from 'react';
import './App.css';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');

  const addTodo = () => {
    if (inputText.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputText,
        completed: false
      }]);
      setInputText('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1>📝 Todo List</h1>
        <div className="input-section">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Add a new task..."
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo}>Add</button>
        </div>
        <div className="todos-list">
          {todos.map(todo => (
            <div key={todo.id} className={\`todo-item \${todo.completed ? 'completed' : ''}\`}>
              <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;`
        },
        {
          name: "App.css",
          language: "css",
          content: `body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.app {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.todo-container {
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  max-width: 500px;
  width: 100%;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input {
  flex: 1;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
}

button {
  padding: 12px 20px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #5a67d8;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  margin: 10px 0;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
}

.todo-item.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.todo-item span {
  flex: 1;
}

.todo-item button {
  background: #dc3545;
  padding: 8px 15px;
  font-size: 14px;
}

.todo-item button:hover {
  background: #c82333;
}`
        }
      ]
    };
  }
  
  // Check for weather apps
  if (lowerPrompt.includes('weather') || lowerPrompt.includes('temperature') || lowerPrompt.includes('forecast')) {
    return {
      name: "Weather Dashboard",
      description: "A weather app showing current conditions and forecast",
      framework: "React + TypeScript",
      files: [
        {
          name: "App.tsx",
          language: "typescript",
          content: `import React, { useState } from 'react';
import './App.css';

interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);

  const mockWeatherData: WeatherData[] = [
    { city: 'New York', temperature: 22, condition: 'Sunny', humidity: 65, windSpeed: 12 },
    { city: 'London', temperature: 15, condition: 'Cloudy', humidity: 78, windSpeed: 8 },
    { city: 'Tokyo', temperature: 28, condition: 'Partly Cloudy', humidity: 72, windSpeed: 15 },
    { city: 'Paris', temperature: 18, condition: 'Rainy', humidity: 85, windSpeed: 10 },
  ];

  const fetchWeather = () => {
    if (!city.trim()) return;
    
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const found = mockWeatherData.find(w => 
        w.city.toLowerCase().includes(city.toLowerCase())
      );
      setWeather(found || {
        city: city,
        temperature: Math.floor(Math.random() * 30) + 10,
        condition: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 40) + 50,
        windSpeed: Math.floor(Math.random() * 20) + 5
      });
      setLoading(false);
    }, 1000);
  };

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return '☀️';
      case 'cloudy': return '☁️';
      case 'rainy': return '🌧️';
      case 'partly cloudy': return '⛅';
      default: return '🌤️';
    }
  };

  return (
    <div className="app">
      <div className="weather-container">
        <h1>🌤️ Weather Dashboard</h1>
        
        <div className="search-section">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
          />
          <button onClick={fetchWeather} disabled={loading}>
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </div>

        {weather && (
          <div className="weather-card">
            <div className="weather-header">
              <h2>{weather.city}</h2>
              <span className="weather-icon">{getWeatherIcon(weather.condition)}</span>
            </div>
            
            <div className="temperature">
              <span className="temp-value">{weather.temperature}°C</span>
              <span className="condition">{weather.condition}</span>
            </div>
            
            <div className="weather-details">
              <div className="detail">
                <span className="label">Humidity</span>
                <span className="value">{weather.humidity}%</span>
              </div>
              <div className="detail">
                <span className="label">Wind Speed</span>
                <span className="value">{weather.windSpeed} km/h</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;`
        },
        {
          name: "App.css",
          language: "css",
          content: `body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  min-height: 100vh;
}

.app {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.weather-container {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 2.5rem;
}

.search-section {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
}

input {
  flex: 1;
  padding: 15px;
  border: 2px solid #ddd;
  border-radius: 10px;
  font-size: 16px;
}

button {
  padding: 15px 25px;
  background: #74b9ff;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
}

button:hover:not(:disabled) {
  background: #0984e3;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.weather-card {
  background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
  color: white;
  border-radius: 15px;
  padding: 30px;
  text-align: center;
}

.weather-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.weather-header h2 {
  margin: 0;
  font-size: 1.8rem;
}

.weather-icon {
  font-size: 3rem;
}

.temperature {
  margin: 30px 0;
}

.temp-value {
  font-size: 4rem;
  font-weight: bold;
  display: block;
}

.condition {
  font-size: 1.2rem;
  opacity: 0.9;
}

.weather-details {
  display: flex;
  justify-content: space-around;
  margin-top: 30px;
}

.detail {
  text-align: center;
}

.detail .label {
  display: block;
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 5px;
}

.detail .value {
  font-size: 1.2rem;
  font-weight: 600;
}`
        }
      ]
    };
  }

  // Default counter app for other prompts
  return {
    name: "Interactive Counter",
    description: "A simple counter app to learn React basics",
    framework: "React + TypeScript",
    files: [
      {
        name: "App.tsx",
        language: "typescript",
        content: `import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <div className="counter-container">
        <h1>🔢 Counter App</h1>
        <div className="counter-display">
          <span className="count-value">{count}</span>
        </div>
        <div className="button-group">
          <button 
            className="btn btn-decrement" 
            onClick={() => setCount(count - 1)}
          >
            - Decrease
          </button>
          <button 
            className="btn btn-reset" 
            onClick={() => setCount(0)}
          >
            🔄 Reset
          </button>
          <button 
            className="btn btn-increment" 
            onClick={() => setCount(count + 1)}
          >
            + Increase
          </button>
        </div>
        <p className="description">
          Click the buttons to change the counter value!
        </p>
      </div>
    </div>
  );
}

export default App;`
      },
      {
        name: "App.css",
        language: "css",
        content: `body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.app {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}

.counter-container {
  background: white;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  max-width: 400px;
  width: 100%;
}

h1 {
  color: #333;
  margin-bottom: 30px;
  font-size: 2.5rem;
}

.counter-display {
  background: #f8f9fa;
  border-radius: 15px;
  padding: 30px;
  margin: 30px 0;
  border: 3px solid #e9ecef;
}

.count-value {
  font-size: 4rem;
  font-weight: bold;
  color: #667eea;
}

.button-group {
  display: flex;
  gap: 15px;
  margin: 30px 0;
  flex-wrap: wrap;
  justify-content: center;
}

.btn {
  padding: 15px 25px;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
}

.btn-increment {
  background: #28a745;
  color: white;
}

.btn-increment:hover {
  background: #218838;
  transform: translateY(-2px);
}

.btn-decrement {
  background: #dc3545;
  color: white;
}

.btn-decrement:hover {
  background: #c82333;
  transform: translateY(-2px);
}

.btn-reset {
  background: #6c757d;
  color: white;
}

.btn-reset:hover {
  background: #5a6268;
  transform: translateY(-2px);
}

.description {
  color: #666;
  font-size: 1.1rem;
  margin-top: 20px;
}`
      }
    ]
  };
};
