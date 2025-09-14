import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Badge } from '@/components/ui/badge';

interface File {
  name: string;
  content: string;
  language: string;
}

interface CodeEditorProps {
  files: File[];
}

const CodeEditor = ({ files }: CodeEditorProps) => {
  const [selectedFile, setSelectedFile] = useState(files[0]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (files.length > 0 && !selectedFile) {
      setSelectedFile(files[0]);
    }
  }, [files, selectedFile]);

  const handleEditorDidMount = () => {
    setIsLoading(false);
  };

  const getLanguageFromExtension = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    const languageMap: { [key: string]: string } = {
      'tsx': 'typescript',
      'ts': 'typescript',
      'jsx': 'javascript',
      'js': 'javascript',
      'css': 'css',
      'html': 'html',
      'json': 'json',
      'md': 'markdown',
    };
    return languageMap[ext || ''] || 'typescript';
  };

  if (!selectedFile || files.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-editor-bg">
        <p className="text-muted-foreground">No files available</p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[650px] flex flex-col bg-editor-bg">
      {/* File Tabs */}
      <div className="flex items-center gap-1 p-2 border-b border-editor-border bg-muted/20 overflow-x-auto">
        <AnimatePresence>
          {files.map((file) => (
            <motion.button
              key={file.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedFile(file)}
              className={`px-4 py-2 rounded-lg text-sm font-mono transition-all whitespace-nowrap ${
                selectedFile.name === file.name
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-background hover:bg-muted text-foreground'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{file.name}</span>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${
                    selectedFile.name === file.name 
                      ? 'border-primary-foreground/30 text-primary-foreground/80' 
                      : ''
                  }`}
                >
                  {file.language}
                </Badge>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Editor */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-editor-bg z-10"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="text-muted-foreground">Loading editor...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          key={selectedFile.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="h-full"
        >
          <Editor
            height="100%"
            language={getLanguageFromExtension(selectedFile.name)}
            value={selectedFile.content}
            theme="vs-dark"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              fontSize: 14,
              fontFamily: '"Fira Code", "Monaco", "Consolas", monospace',
              lineNumbers: 'on',
              glyphMargin: false,
              folding: true,
              lineDecorationsWidth: 0,
              lineNumbersMinChars: 0,
              renderLineHighlight: 'line',
              scrollbar: {
                vertical: 'auto',
                horizontal: 'auto',
                verticalScrollbarSize: 8,
                horizontalScrollbarSize: 8,
              },
              overviewRulerBorder: false,
              hideCursorInOverviewRuler: true,
              wordWrap: 'on',
              automaticLayout: true,
            }}
            onMount={handleEditorDidMount}
          />
        </motion.div>
      </div>

      {/* Footer Info */}
      <div className="px-4 py-2 border-t border-editor-border bg-muted/20 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span>Language: {getLanguageFromExtension(selectedFile.name)}</span>
          <span>Lines: {selectedFile.content.split('\n').length}</span>
          <span>Characters: {selectedFile.content.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full" />
          <span>Ready</span>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;