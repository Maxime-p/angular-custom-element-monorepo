# Angular Custom Elements Architecture

This project demonstrates a micro-frontend architecture using Angular Custom Elements to share reusable components between different applications.

## Architecture Overview

### Applications

1. **MFE1** (`monorepo/mfe1`) - Micro-Frontend 1
   - Provides `Feature1Component` as a Custom Element
   - Exposes as `<mfe1-feature>` web component
   - Contains a counter with event emission
   - **Built with browser-esbuild** for optimal performance

2. **MFE2** (`monorepo/mfe2`) - Micro-Frontend 2
   - Provides `Feature2Component` as a Custom Element
   - Exposes as `<mfe2-feature>` web component
   - Contains an input field with value change events
   - **Built with browser-esbuild** for optimal performance

3. **Shell** (`monorepo/shell`) - Shell Application
   - Runs inside the Nx monorepo
   - Imports MFE components **directly** via TypeScript paths
   - Optimal for development within the same workspace

4. **Host** (`host/`) - Isolated Host Application
   - Standalone application outside the monorepo
   - Loads MFE Custom Elements **dynamically via HTTP**
   - Simulates a production scenario with remote loading

## Key Features

### Custom Elements (@angular/elements)
- MFE1 and MFE2 are built as self-contained Custom Elements
- Each bundle can be loaded independently
- No version conflicts with the host application
- Encapsulated styles and functionality

### Build Strategy: browser-esbuild
We use `@angular-devkit/build-angular:browser-esbuild` instead of the `application` builder for several reasons:

**Advantages for Custom Elements**:
- ⚡ **Faster builds**: esbuild is 10-100x faster than webpack
- 📦 **Simpler output**: Single bundle structure, easier to load dynamically
- 🎯 **Better for standalone bundles**: Optimized for creating independent components
- 🔧 **Less configuration**: Fewer chunks to manage
- 🚀 **Smaller bundle size**: More efficient tree-shaking

**Output structure**:
```
dist/mfe1/
  ├── index.html
  ├── main.js          ← Custom Element (all-in-one)
  ├── polyfills.js     ← Zone.js
  └── styles.css       ← Styles
```

This makes it much easier for the Host app to load Custom Elements dynamically via HTTP.

### Two Integration Patterns

#### 1. Direct Import (Shell)
- Uses TypeScript path mapping (`@mfe1/features`, `@mfe2/features`)
- Compiles together for better optimization
- Ideal for same-workspace scenarios
- Full TypeScript support

#### 2. Remote Loading (Host)
- Loads Custom Elements from static HTTP server
- Simulates real production scenario (CDN, separate deployments)
- No direct dependencies between applications
- Version independence

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm

### Build and Serve MFE Custom Elements

Navigate to the monorepo directory:

\`\`\`bash
cd monorepo
pnpm install

# Build MFE1 and serve it on port 4201
nx run mfe1:build
nx run mfe1:serve-static --port=4201

# Build MFE2 and serve it on port 4202 (in another terminal)
nx run mfe2:build
nx run mfe2:serve-static --port=4202
\`\`\`

### Run Shell Application

In the monorepo directory:

\`\`\`bash
nx serve shell
\`\`\`

The Shell app will run on http://localhost:4200 and import components directly.

### Run Host Application

In the host directory:

\`\`\`bash
cd host
pnpm install
pnpm start
\`\`\`

The Host app will run on http://localhost:4300 and load custom elements remotely from the static servers (ports 4201 and 4202).

## Component API

### mfe1-feature

**Inputs:**
- `message` (string): Message to display

**Outputs:**
- `customEvent`: Emits `{ counter: number }` when "Send Event" is clicked

**Usage:**
\`\`\`html
<mfe1-feature 
  message="Hello from Shell"
  (customEvent)="handleEvent($event)">
</mfe1-feature>
\`\`\`

### mfe2-feature

**Inputs:**
- `title` (string): Title to display

**Outputs:**
- `valueChanged`: Emits the current input value as string

**Usage:**
\`\`\`html
<mfe2-feature 
  title="My Title"
  (valueChanged)="handleValueChange($event)">
</mfe2-feature>
\`\`\`

## Project Structure

\`\`\`
angular-custom-element/
├── monorepo/                          # Nx monorepo
│   ├── mfe1/                          # Micro-Frontend 1
│   │   └── src/app/features/
│   │       └── feature1.component.ts  # Reusable component
│   ├── mfe2/                          # Micro-Frontend 2
│   │   └── src/app/features/
│   │       └── feature2.component.ts  # Reusable component
│   ├── shell/                         # Shell app (direct imports)
│   │   └── src/app/
│   │       └── app.component.ts       # Uses MFE components
│   └── tsconfig.base.json             # Path mappings
│
└── host/                              # Isolated host app
    └── src/app/
        ├── services/
        │   └── custom-element-loader.service.ts  # Dynamic script loader
        └── app.component.ts           # Loads custom elements via HTTP
\`\`\`

## Build Output

When you build MFE1 or MFE2, the output is in `dist/mfe1/browser/` or `dist/mfe2/browser/`:
- `main.js` - The Custom Element bundle
- `polyfills.js` - Angular polyfills (zone.js)
- Other chunk files

## Production Deployment

### MFE Deployment
1. Build each MFE: `nx build mfe1 --configuration=production`
2. Deploy `dist/mfe1/browser/` to a CDN or static server
3. Note the public URL of `main.js`

### Host Configuration
Update the custom element URLs in `host/src/app/app.component.ts`:
\`\`\`typescript
await this.customElementLoader.loadMultipleCustomElements([
  'https://cdn.example.com/mfe1/main.js',
  'https://cdn.example.com/mfe2/main.js'
]);
\`\`\`

## Future Optimizations

- **Shared dependencies**: Use Module Federation or external dependencies to avoid duplicating Angular runtime
- **Lazy loading**: Load custom elements only when needed
- **Version management**: Implement versioning strategy for custom elements
- **Error boundaries**: Add error handling for failed script loads
- **Caching strategy**: Implement proper cache headers and SRI
- **Bundle size optimization**: Tree-shaking, code splitting, compression

## Troubleshooting

### Host app shows "Loading micro-frontends..." forever
Make sure MFE static servers are running on ports 4201 and 4202.

### CORS errors
Ensure the static servers are configured to allow CORS from the Host app origin.

### Custom element not defined
Check browser console for script loading errors. Verify the script URLs are correct.

## Technologies Used

- Angular 19.2
- @angular/elements
- Nx 20.8
- TypeScript 5.8
- Custom Elements (Web Components API)
