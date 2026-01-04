// App.js
// Main application with theme support and stats panel

import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { StatsPanel } from './StatsPanel';
import { ThemeProvider, useTheme } from './ThemeContext';
import { ReactFlowProvider } from 'reactflow';
import './index.css';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <span className="theme-toggle-icon">
        {theme === 'dark' ? '🌙' : '☀️'}
      </span>
      <span className="theme-toggle-label">
        {theme === 'dark' ? 'Dark' : 'Light'}
      </span>
    </button>
  );
};

const AppContent = () => {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-logo">
          ⚡ <span>VectorShift</span>
        </div>
        <div className="header-right">
          <StatsPanel />
          <ThemeToggle />
        </div>
      </header>

      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <ReactFlowProvider>
        <AppContent />
      </ReactFlowProvider>
    </ThemeProvider>
  );
}

export default App;
