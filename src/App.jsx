import { useState } from 'react';
import { Button } from './components/Button';
import { LoginForm } from './components/LoginForm';
import { add, multiply, formatPrice } from './utils/mathUtils';
import './App.css';

function App() {
  const [loginData, setLoginData] = useState(null);

  const handleLogin = (data) => {
    setLoginData(data);
    console.log('Login successful:', data);
  };

  const handleButtonClick = () => {
    console.log('Button was clicked!');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🧪 React Testing Tutorial</h1>
        <p className="subtitle">Learn Testing with Vitest & React Testing Library</p>
      </header>

      <main className="app-main">
        {/* Section 1: Utility Functions Demo */}
        <section className="demo-section">
          <h2>📊 Unit Testing - Pure Functions</h2>
          <div className="demo-content">
            <div className="demo-card">
              <h3>Math Operations</h3>
              <p>5 + 3 = <strong>{add(5, 3)}</strong></p>
              <p>4 × 5 = <strong>{multiply(4, 5)}</strong></p>
              <p>Price: <strong>{formatPrice(99.99)}</strong></p>
            </div>
            <div className="info-box">
              <p>✅ See <code>src/utils/mathUtils.test.js</code></p>
              <p>Tests pure functions in isolation</p>
            </div>
          </div>
        </section>

        {/* Section 2: Component Testing Demo */}
        <section className="demo-section">
          <h2>🎯 Component Testing - Interactive Elements</h2>
          <div className="demo-content">
            <div className="demo-card">
              <h3>Button Component</h3>
              <Button label="Click Me!" onClick={handleButtonClick} />
              <Button label="Disabled Button" disabled={true} />
            </div>
            <div className="info-box">
              <p>✅ See <code>src/components/Button.test.jsx</code></p>
              <p>Tests rendering, state, and user interactions</p>
            </div>
          </div>
        </section>

        {/* Section 3: Integration Testing Demo */}
        <section className="demo-section">
          <h2>🔗 Integration Testing - Complex Forms</h2>
          <div className="demo-content">
            <div className="demo-card">
              <LoginForm onSubmit={handleLogin} />
              {loginData && (
                <div className="success-message">
                  ✅ Logged in as: {loginData.email}
                </div>
              )}
            </div>
            <div className="info-box">
              <p>✅ See <code>src/components/LoginForm.test.jsx</code></p>
              <p>Tests validation, async operations, and user flows</p>
            </div>
          </div>
        </section>

        {/* Testing Commands */}
        <section className="demo-section commands-section">
          <h2>🚀 How to Run Tests</h2>
          <div className="commands-grid">
            <div className="command-card">
              <code>npm test</code>
              <p>Run all tests once</p>
            </div>
            <div className="command-card">
              <code>npm run test:watch</code>
              <p>Run tests in watch mode</p>
            </div>
            <div className="command-card">
              <code>npm run test:ui</code>
              <p>Open visual test UI</p>
            </div>
            <div className="command-card">
              <code>npm run test:coverage</code>
              <p>Generate coverage report</p>
            </div>
          </div>
        </section>

        {/* Testing Concepts */}
        <section className="demo-section concepts-section">
          <h2>📚 Testing Concepts Covered</h2>
          <div className="concepts-grid">
            <div className="concept-card">
              <h3>Unit Tests</h3>
              <p>Test individual functions in isolation</p>
              <ul>
                <li>Pure functions</li>
                <li>Fast execution</li>
                <li>Easy to debug</li>
              </ul>
            </div>
            <div className="concept-card">
              <h3>Component Tests</h3>
              <p>Test React components</p>
              <ul>
                <li>Rendering</li>
                <li>User interactions</li>
                <li>State changes</li>
              </ul>
            </div>
            <div className="concept-card">
              <h3>Integration Tests</h3>
              <p>Test multiple parts together</p>
              <ul>
                <li>Form validation</li>
                <li>Async operations</li>
                <li>User flows</li>
              </ul>
            </div>
            <div className="concept-card">
              <h3>Best Practices</h3>
              <p>Testing guidelines</p>
              <ul>
                <li>Test behavior, not implementation</li>
                <li>Use accessible queries</li>
                <li>Mock external dependencies</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ using Vitest & React Testing Library</p>
      </footer>
    </div>
  );
}

export default App;
