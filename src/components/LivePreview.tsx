import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sandpack } from '@codesandbox/sandpack-react';
import { Button } from '@/components/ui/button';
import { RefreshCw, ExternalLink, Smartphone, Monitor, Tablet, AlertTriangle } from 'lucide-react';
import ErrorPreview, { ErrorDetails } from './ErrorPreview';
import ErrorBoundary from './ErrorBoundary';

interface File {
  name: string;
  content: string;
  language: string;
}

interface LivePreviewProps {
  files: File[];
}

const LivePreview = ({ files }: LivePreviewProps) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sandpackFiles, setSandpackFiles] = useState<{ [key: string]: string }>({});
  const [errors, setErrors] = useState<ErrorDetails[]>([]);
  const [showErrors, setShowErrors] = useState(false);

  useEffect(() => {
    // Convert files array to Sandpack format
    const filesObject: { [key: string]: string } = {};
    
    files.forEach(file => {
      // Map file names to Sandpack convention
      let sandpackPath = file.name;
      
      if (file.name === 'App.tsx' || file.name === 'App.jsx') {
        sandpackPath = '/App.tsx';
      } else if (file.name === 'index.tsx' || file.name === 'index.jsx') {
        sandpackPath = '/index.tsx';
      } else if (file.name === 'styles.css' || file.name === 'App.css') {
        sandpackPath = '/App.css';
      } else {
        sandpackPath = `/${file.name}`;
      }
      
      filesObject[sandpackPath] = file.content;
    });

    // Ensure we have required files for React - only if no App file exists
    if (!filesObject['/App.tsx'] && !filesObject['/App.jsx'] && !filesObject['/src/App.tsx']) {
      // This should rarely happen with AI generation
      console.warn('No App component found, creating fallback');
    }

    if (!filesObject['/index.tsx'] && !filesObject['/index.jsx']) {
      filesObject['/index.tsx'] = `import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}`;
    }

    setSandpackFiles(filesObject);
  }, [files]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setErrors([]);
    setShowErrors(false);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleSandpackError = useCallback((error: any) => {
    const errorDetail: ErrorDetails = {
      type: error.type || 'runtime',
      message: error.message || 'An error occurred in the preview',
      file: error.file,
      line: error.line,
      column: error.column,
      stack: error.stack,
      timestamp: new Date(),
      severity: 'error'
    };
    
    setErrors(prev => {
      const exists = prev.find(e => 
        e.message === errorDetail.message && 
        e.file === errorDetail.file &&
        e.line === errorDetail.line
      );
      if (exists) return prev;
      return [...prev, errorDetail];
    });
    setShowErrors(true);
  }, []);

  const clearErrors = () => {
    setErrors([]);
    setShowErrors(false);
  };

  const viewModeStyles = {
    desktop: 'w-full h-full',
    tablet: 'w-[768px] h-[1024px] mx-auto',
    mobile: 'w-[375px] h-[667px] mx-auto'
  };

  const ViewModeIcon = {
    desktop: Monitor,
    tablet: Tablet,
    mobile: Smartphone
  };

  return (
    <div className="h-full flex flex-col bg-muted/20">
      {/* Preview Controls */}
      <div className="p-4 border-b border-editor-border bg-background/50 flex items-center justify-between">
        {errors.length > 0 && (
          <div className="flex items-center gap-2 mr-4">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <Button
              size="sm"
              variant={showErrors ? "default" : "outline"}
              onClick={() => setShowErrors(!showErrors)}
              className="text-xs"
            >
              {errors.length} Error{errors.length > 1 ? 's' : ''}
            </Button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Preview Mode:</span>
          {(['desktop', 'tablet', 'mobile'] as const).map((mode) => {
            const Icon = ViewModeIcon[mode];
            return (
              <Button
                key={mode}
                size="sm"
                variant={viewMode === mode ? 'default' : 'outline'}
                onClick={() => setViewMode(mode)}
                className={viewMode === mode ? 'bg-primary text-primary-foreground' : ''}
              >
                <Icon className="w-4 h-4 mr-1" />
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button size="sm" variant="outline">
            <ExternalLink className="w-4 h-4 mr-1" />
            Open in New Tab
          </Button>
        </div>
      </div>

      {/* Error Preview */}
      {showErrors && errors.length > 0 && (
        <div className="p-4 border-b border-editor-border bg-destructive/5">
          <ErrorPreview 
            errors={errors} 
            onClearErrors={clearErrors}
            onRetry={handleRefresh}
          />
        </div>
      )}

      {/* Preview Area */}
      <div className="flex-1 p-4 overflow-auto bg-gradient-to-br from-muted/30 to-background/50">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`${viewModeStyles[viewMode]} bg-white rounded-lg shadow-2xl overflow-hidden border border-editor-border`}
          style={{ minHeight: '600px', height: '600px' }}
        >
          {Object.keys(sandpackFiles).length > 0 ? (
            <ErrorBoundary onError={(error, errorInfo) => {
              handleSandpackError({
                type: 'runtime',
                message: error.message,
                stack: error.stack,
                timestamp: new Date(),
                severity: 'error'
              });
            }}>
              <Sandpack
                key={isRefreshing ? Date.now() : 'sandpack'}
                template="react-ts"
                files={sandpackFiles}
                theme="light"
                options={{
                  showNavigator: false,
                  showTabs: false,
                  showLineNumbers: false,
                  showInlineErrors: true,
                  wrapContent: true,
                  editorHeight: 0,
                  editorWidthPercentage: 0,
                  layout: "preview",
                  showConsole: false,
                  showConsoleButton: false,
                  autorun: true,
                  autoReload: true
                }}
                customSetup={{
                  dependencies: {
                    "react": "^18.2.0",
                    "react-dom": "^18.2.0",
                    "@types/react": "^18.0.0",
                    "@types/react-dom": "^18.0.0"
                  }
                }}
              />
            </ErrorBoundary>
          ) : (
            <div className="flex items-center justify-center h-full bg-white">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading preview...</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Preview Info */}
      <div className="px-4 py-2 border-t border-editor-border bg-muted/30 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span>Runtime: React 18</span>
          <span>Bundler: Sandpack</span>
          <span>Files: {files.length}</span>
          {errors.length > 0 && (
            <span className="text-destructive">Errors: {errors.length}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${errors.length > 0 ? 'bg-destructive animate-pulse' : 'bg-green-500 animate-pulse'}`} />
          <span>{errors.length > 0 ? 'Errors Detected' : 'Live Preview Active'}</span>
        </div>
      </div>
    </div>
  );
};

export default LivePreview;