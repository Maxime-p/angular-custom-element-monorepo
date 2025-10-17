import { type DetailedHTMLProps, type HTMLAttributes, useEffect, useRef, useState } from 'react'
import './App.css'

// TypeScript Custom Elements declaration
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'mfe1-feature': DetailedHTMLProps<HTMLAttributes<HTMLElement> & {
        message?: string;
      }, HTMLElement>;
      'mfe2-feature': DetailedHTMLProps<HTMLAttributes<HTMLElement> & {
        title?: string;
      }, HTMLElement>;
    }
  }
}

function App() {
  const [mfesLoaded, setMfesLoaded] = useState(false);
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const mfe1Ref = useRef<HTMLElement>(null);
  const mfe2Ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const loadCustomElements = async () => {
      try {
        // Load MFE1
        await loadScript('http://localhost:4201/main.js');
        // Load MFE2
        await loadScript('http://localhost:4202/main.js');

        setMfesLoaded(true);
        console.log('✅ All custom elements loaded in React app');
      } catch (error) {
        console.error('❌ Error loading custom elements:', error);
        setLoadingError('Failed to load micro-frontends. Make sure servers are running on ports 4201 and 4202.');
      }
    };

    loadCustomElements();
  }, []);

  const loadScript = (src: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.type = 'text/javascript';
      script.onload = () => resolve();
      script.onerror = (error) => reject(error);
      document.body.appendChild(script);
    });
  };

  const handleMfe1Event = (event: Event) => {
    const customEvent = event as CustomEvent;
    console.log('MFE1 Event in React:', customEvent.detail);
    alert(`Counter from MFE1: ${customEvent.detail.counter}`);
  };

  const handleMfe2Event = (event: Event) => {
    const customEvent = event as CustomEvent;
    console.log('MFE2 TODO stats in React:', customEvent.detail);
  };

  useEffect(() => {
    if (mfesLoaded) {
      const mfe1 = document.querySelector('mfe1-feature');
      const mfe2 = document.querySelector('mfe2-feature');

      if (mfe1) {
        mfe1.addEventListener('customEvent', handleMfe1Event);
      }
      if (mfe2) {
        mfe2.addEventListener('todosChanged', handleMfe2Event);
      }

      return () => {
        if (mfe1) mfe1.removeEventListener('customEvent', handleMfe1Event);
        if (mfe2) mfe2.removeEventListener('todosChanged', handleMfe2Event);
      };
    }
  }, [mfesLoaded]);

  // MFE1 Controls
  const resetMfe1Counter = () => mfe1Ref.current?.['reset']?.();
  const setMfe1CounterTo10 = () => mfe1Ref.current?.['setCounter']?.(10);
  const incrementMfe1By5 = () => mfe1Ref.current?.['increment']?.(5);
  const getMfe1CounterValue = () => {
    const value = mfe1Ref.current?.['getCounter']?.();
    alert(`MFE1 Counter Value: ${value}`);
  };

  // MFE2 Controls
  const addQuickTodo = () => mfe2Ref.current?.['addTodo']?.({ text: `Task ${Math.floor(Math.random() * 1000)}` });
  const completeAllTodos = () => mfe2Ref.current?.['completeAll']?.();
  const uncompleteAllTodos = () => mfe2Ref.current?.['uncompleteAll']?.();
  const clearAllTodos = () => mfe2Ref.current?.['clearAll']?.();
  const showTodosStats = () => {
    const stats = mfe2Ref.current?.['getStats']?.();
    alert(`MFE2 Todos Stats: ${JSON.stringify(stats)}`);
  };

  // @ts-ignore
  // @ts-ignore
  return (
    <div className="app-container">
      <header>
        <h1>⚛️ React Host Application</h1>
        <p>Loading Angular Custom Elements into a React application</p>
        <div className="badge">React 18 + Vite + TypeScript</div>
      </header>

      {!mfesLoaded && !loadingError && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading micro-frontends...</p>
        </div>
      )}

      {loadingError && (
        <div className="error">
          <h3>❌ Error Loading MFEs</h3>
          <p>{loadingError}</p>
          <div className="error-help">
            <p>To fix this, run in the monorepo directory:</p>
            <code>pnpm run serve:mfes</code>
          </div>
        </div>
      )}

      {mfesLoaded && (
        <div className="mfe-container">
          <section className="mfe-section">
            <h2>MFE1 - Counter Component</h2>
            <div className="control-panel">
              <h4>🎮 React Controls for MFE1</h4>
              <div className="button-group">
                <button className="control-btn primary" onClick={resetMfe1Counter}>🔄 Reset Counter</button>
                <button className="control-btn primary" onClick={setMfe1CounterTo10}>🔢 Set to 10</button>
                <button className="control-btn primary" onClick={incrementMfe1By5}>➕ Add 5</button>
                <button className="control-btn info" onClick={getMfe1CounterValue}>📊 Show Value</button>
              </div>
            </div>
            <mfe1-feature ref={mfe1Ref} message="Hello from React! 🚀" />
          </section>

          <section className="mfe-section">
            <h2>MFE2 - TODO Application</h2>
            <div className="control-panel">
              <h4>🎮 React Controls for MFE2</h4>
              <div className="button-group">
                <button className="control-btn success" onClick={addQuickTodo}>⚡ Add Random Task</button>
                <button className="control-btn success" onClick={completeAllTodos}>✅ Complete All</button>
                <button className="control-btn warning" onClick={uncompleteAllTodos}>↩️ Uncomplete All</button>
                <button className="control-btn danger" onClick={clearAllTodos}>🗑️ Clear All</button>
                <button className="control-btn info" onClick={showTodosStats}>📊 Show Stats</button>
              </div>
            </div>
            <mfe2-feature ref={mfe2Ref} title="React Tasks" />
          </section>
        </div>
      )}

      <footer>
        <p>🔗 Custom Elements loaded from: localhost:4201 & localhost:4202</p>
      </footer>
    </div>
  )
}

export default App
