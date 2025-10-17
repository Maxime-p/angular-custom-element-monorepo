import './style.css'

// Function to dynamically load a script
function loadScript(src: string): Promise<void> {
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
}

// App initialization
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="app-container">
    <header>
      <h1>🎯 Native JavaScript Host</h1>
      <p>Loading Angular Custom Elements in Vanilla JavaScript</p>
      <div class="badge">TypeScript + Vite</div>
    </header>

    <div id="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading micro-frontends...</p>
    </div>

    <div id="error" class="error" style="display: none;">
      <h3>❌ Error Loading MFEs</h3>
      <p id="error-message"></p>
      <div class="error-help">
        <p>To fix this, run in the monorepo directory:</p>
        <code>pnpm run serve:mfes</code>
      </div>
    </div>

    <div id="mfe-container" class="mfe-container" style="display: none;">
      <section class="mfe-section">
        <h2>MFE1 - Counter Component</h2>
        <div class="control-panel">
          <h4>🎮 Native Controls for MFE1</h4>
          <div class="button-group">
            <button id="reset-mfe1">🔄 Reset Counter</button>
            <button id="set-mfe1-10">🔢 Set to 10</button>
            <button id="inc-mfe1-5">➕ Add 5</button>
            <button id="show-mfe1">📊 Show Value</button>
          </div>
        </div>
        <mfe1-feature id="mfe1-feature" message="Hello from Native JS! 🚀"></mfe1-feature>
      </section>

      <section class="mfe-section">
        <h2>MFE2 - TODO Application</h2>
        <div class="control-panel">
          <h4>🎮 Native Controls for MFE2</h4>
          <div class="button-group">
            <button id="add-todo">⚡ Add Random Task</button>
            <button id="complete-all">✅ Complete All</button>
            <button id="uncomplete-all">↩️ Uncomplete All</button>
            <button id="clear-all">🗑️ Clear All</button>
            <button id="show-stats">📊 Show Stats</button>
          </div>
        </div>
        <mfe2-feature id="mfe2-feature" title="Native Tasks"></mfe2-feature>
      </section>
    </div>

    <footer>
      <p>🔗 Custom Elements loaded from: localhost:4201 & localhost:4202</p>
    </footer>
  </div>
`;

// Load Custom Elements
async function loadCustomElements() {
  const loading = document.getElementById('loading')!;
  const error = document.getElementById('error')!;
  const mfeContainer = document.getElementById('mfe-container')!;
  const errorMessage = document.getElementById('error-message')!;

  try {
    console.log('📦 Loading MFE1 from http://localhost:4201/main.js');
    await loadScript('http://localhost:4201/main.js');

    console.log('📦 Loading MFE2 from http://localhost:4202/main.js');
    await loadScript('http://localhost:4202/main.js');

    console.log('✅ All custom elements loaded successfully!');

    // Show components
    loading.style.display = 'none';
    mfeContainer.style.display = 'block';

    // Add event listeners
    setupEventListeners();
    setupMfeControls();

  } catch (err) {
    console.error('❌ Error loading custom elements:', err);
    loading.style.display = 'none';
    error.style.display = 'block';
    errorMessage.textContent = 'Failed to load micro-frontends. Make sure servers are running on ports 4201 and 4202.';
  }
}

// Set up event listeners for Custom Elements
function setupEventListeners() {
  const mfe1 = document.querySelector('mfe1-feature');
  const mfe2 = document.querySelector('mfe2-feature');

  if (mfe1) {
    mfe1.addEventListener('customEvent', (event: Event) => {
      const customEvent = event as CustomEvent;
      console.log('📣 MFE1 Event received:', customEvent.detail);
      alert(`Counter from MFE1: ${customEvent.detail.counter}`);
    });
    console.log('✅ MFE1 event listener attached');
  }

  if (mfe2) {
    mfe2.addEventListener('todosChanged', (event: Event) => {
      const customEvent = event as CustomEvent;
      console.log('📣 MFE2 TODO stats:', customEvent.detail);
    });
    console.log('✅ MFE2 event listener attached');
  }
}

// After MFEs are loaded, add listeners for the buttons
async function setupMfeControls() {
  // MFE1
  const mfe1 = document.getElementById('mfe1-feature');
  document.getElementById('reset-mfe1')?.addEventListener('click', () => mfe1?.['reset']?.());
  document.getElementById('set-mfe1-10')?.addEventListener('click', () => mfe1?.['setCounter']?.(10));
  document.getElementById('inc-mfe1-5')?.addEventListener('click', () => mfe1?.['increment']?.(5));
  document.getElementById('show-mfe1')?.addEventListener('click', () => {
    const value = mfe1?.['getCounter']?.();
    alert(`MFE1 Counter Value: ${value}`);
  });

  // MFE2
  const mfe2 = document.getElementById('mfe2-feature');
  document.getElementById('add-todo')?.addEventListener('click', () => mfe2?.['addTodo']?.({ text: `Task ${Math.floor(Math.random() * 1000)}` }));
  document.getElementById('complete-all')?.addEventListener('click', () => mfe2?.['completeAll']?.());
  document.getElementById('uncomplete-all')?.addEventListener('click', () => mfe2?.['uncompleteAll']?.());
  document.getElementById('clear-all')?.addEventListener('click', () => mfe2?.['clearAll']?.());
  document.getElementById('show-stats')?.addEventListener('click', () => {
    const stats = mfe2?.['getStats']?.();
    alert(`MFE2 Todos Stats: ${JSON.stringify(stats)}`);
  });
}

// Start the application
loadCustomElements();
