import JSZip from 'jszip';

interface ProjectFile {
  name: string;
  content: string;
}

export const downloadProjectAsZip = async (
  projectName: string,
  files: ProjectFile[]
) => {
  const zip = new JSZip();
  
  // Create a folder with the project name
  const projectFolder = zip.folder(projectName.toLowerCase().replace(/\s+/g, '-'));
  
  if (!projectFolder) {
    throw new Error('Failed to create project folder');
  }

  // Add package.json
  const packageJson = {
    name: projectName.toLowerCase().replace(/\s+/g, '-'),
    version: '1.0.0',
    private: true,
    scripts: {
      dev: 'vite',
      build: 'tsc && vite build',
      preview: 'vite preview'
    },
    dependencies: {
      react: '^18.2.0',
      'react-dom': '^18.2.0'
    },
    devDependencies: {
      '@types/react': '^18.2.15',
      '@types/react-dom': '^18.2.7',
      '@vitejs/plugin-react': '^4.0.3',
      typescript: '^5.0.2',
      vite: '^4.4.5'
    }
  };

  projectFolder.file('package.json', JSON.stringify(packageJson, null, 2));

  // Add README.md
  const readme = `# ${projectName}

${files.find(f => f.name.includes('description'))?.content || 'Generated with AI Code Writer'}

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open your browser and navigate to \`http://localhost:5173\`

## Project Structure

\`\`\`
${files.map(file => `├── ${file.name}`).join('\n')}
\`\`\`

## Technologies Used

- React 18
- TypeScript
- Vite
- CSS3

Built with ❤️ using AI Code Writer
`;

  projectFolder.file('README.md', readme);

  // Add vite.config.ts
  const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})`;

  projectFolder.file('vite.config.ts', viteConfig);

  // Add tsconfig.json
  const tsConfig = {
    compilerOptions: {
      target: 'ES2020',
      useDefineForClassFields: true,
      lib: ['ES2020', 'DOM', 'DOM.Iterable'],
      module: 'ESNext',
      skipLibCheck: true,
      moduleResolution: 'bundler',
      allowImportingTsExtensions: true,
      resolveJsonModule: true,
      isolatedModules: true,
      noEmit: true,
      jsx: 'react-jsx',
      strict: true,
      noUnusedLocals: true,
      noUnusedParameters: true,
      noFallthroughCasesInSwitch: true
    },
    include: ['src'],
    references: [{ path: './tsconfig.node.json' }]
  };

  projectFolder.file('tsconfig.json', JSON.stringify(tsConfig, null, 2));

  // Add index.html
  const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${projectName}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

  projectFolder.file('index.html', indexHtml);

  // Add main.tsx if not exists
  const hasMainFile = files.some(f => f.name === 'main.tsx' || f.name === 'index.tsx');
  if (!hasMainFile) {
    const mainTsx = `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`;

    projectFolder.file('src/main.tsx', mainTsx);
  }

  // Create src folder and add project files
  const srcFolder = projectFolder.folder('src');
  if (srcFolder) {
    files.forEach(file => {
      let filePath = file.name;
      
      // Handle file paths - if it's already in components/, keep it
      // Otherwise, put it in the root of src/
      if (file.name.startsWith('components/')) {
        filePath = file.name;
      } else if (file.name.includes('/')) {
        filePath = file.name;
      } else {
        filePath = file.name;
      }

      // Create nested folders if needed
      const pathParts = filePath.split('/');
      let currentFolder = srcFolder;
      
      for (let i = 0; i < pathParts.length - 1; i++) {
        const folderName = pathParts[i];
        let nextFolder = currentFolder.folder(folderName);
        if (!nextFolder) {
          nextFolder = currentFolder.folder(folderName);
        }
        currentFolder = nextFolder!;
      }
      
      const fileName = pathParts[pathParts.length - 1];
      currentFolder.file(fileName, file.content);
    });
  }

  // Generate and download the ZIP
  try {
    const content = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${projectName.toLowerCase().replace(/\s+/g, '-')}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error generating ZIP:', error);
    throw new Error('Failed to generate project ZIP file');
  }
};
