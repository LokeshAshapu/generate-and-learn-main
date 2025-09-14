import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight, FileCode, Lightbulb, Code2, BookOpen } from 'lucide-react';

interface LineExplanation {
  line: number;
  code: string;
  explanation: string;
  concept?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  keywords: string[];
}

interface FileExplanation {
  file: string;
  lines: LineExplanation[];
}

interface ExplanationProps {
  explanations: FileExplanation[];
}

const Explanation = ({ explanations }: ExplanationProps) => {
  const [expandedFiles, setExpandedFiles] = useState<Set<string>>(
    new Set(explanations.slice(0, 1).map(exp => exp.file))
  );
  const [selectedLine, setSelectedLine] = useState<{file: string, line: number} | null>(null);

  const toggleFile = (fileName: string) => {
    const newExpanded = new Set(expandedFiles);
    if (newExpanded.has(fileName)) {
      newExpanded.delete(fileName);
    } else {
      newExpanded.add(fileName);
    }
    setExpandedFiles(newExpanded);
  };

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext === 'tsx' || ext === 'jsx') return '⚛️';
    if (ext === 'ts' || ext === 'js') return '📜';
    if (ext === 'css') return '🎨';
    if (ext === 'html') return '🌐';
    if (ext === 'json') return '📋';
    return '📄';
  };

  const getDifficultyBadge = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
    switch (difficulty) {
      case 'beginner':
        return { label: '🌱 Beginner', variant: 'secondary' as const, color: 'bg-green-100 text-green-800' };
      case 'intermediate':
        return { label: '🌿 Intermediate', variant: 'default' as const, color: 'bg-yellow-100 text-yellow-800' };
      case 'advanced':
        return { label: '🌳 Advanced', variant: 'destructive' as const, color: 'bg-red-100 text-red-800' };
    }
  };

  if (explanations.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-background/50">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Explanations Available</h3>
          <p className="text-muted-foreground">Generate a project to see detailed code explanations.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex bg-background/50">
      {/* File List Sidebar */}
      <div className="w-80 border-r border-editor-border bg-muted/30 p-4 overflow-y-auto">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Code Explanations</h3>
        </div>
        
        <div className="space-y-2">
          {explanations.map((fileExp, index) => (
            <motion.div
              key={fileExp.file}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Button
                variant="ghost"
                className="w-full justify-start p-2 h-auto"
                onClick={() => toggleFile(fileExp.file)}
              >
                <div className="flex items-center gap-2">
                  {expandedFiles.has(fileExp.file) ? 
                    <ChevronDown className="w-4 h-4" /> : 
                    <ChevronRight className="w-4 h-4" />
                  }
                  <span className="text-lg">{getFileIcon(fileExp.file)}</span>
                  <div className="flex flex-col items-start">
                    <span className="font-mono text-sm">{fileExp.file}</span>
                    <span className="text-xs text-muted-foreground">
                      {fileExp.lines.length} explanations
                    </span>
                  </div>
                </div>
              </Button>
              
              <AnimatePresence>
                {expandedFiles.has(fileExp.file) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-6 mt-1 space-y-1 overflow-hidden"
                  >
                    {fileExp.lines.map((line) => (
                      <Button
                        key={`${fileExp.file}-${line.line}`}
                        variant="ghost"
                        size="sm"
                        className={`w-full justify-start text-xs p-2 h-auto ${
                          selectedLine?.file === fileExp.file && selectedLine?.line === line.line
                            ? 'bg-primary/10 text-primary'
                            : 'text-muted-foreground'
                        }`}
                        onClick={() => setSelectedLine({ file: fileExp.file, line: line.line })}
                      >
                        <div className="flex items-center gap-2 w-full">
                          <Badge variant="outline" className="text-xs px-1">
                            {line.line}
                          </Badge>
                          <span className="truncate font-mono">{line.code.slice(0, 20)}...</span>
                        </div>
                      </Button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Explanation Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {selectedLine ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {(() => {
              const fileExp = explanations.find(exp => exp.file === selectedLine.file);
              const lineExp = fileExp?.lines.find(line => line.line === selectedLine.line);
              
              if (!lineExp) return null;
              
              const difficulty = getDifficultyBadge(lineExp.difficulty);
              
              return (
                <>
                  {/* Header */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <FileCode className="w-6 h-6 text-primary" />
                      <h2 className="text-xl font-semibold">{selectedLine.file}</h2>
                      <Badge variant={difficulty.variant}>
                        {difficulty.label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Line {selectedLine.line}</span>
                      <span>•</span>
                      <span>Explanation for this code block</span>
                    </div>
                  </div>

                  {/* Code Block */}
                  <Card className="p-4 bg-editor-bg border-editor-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Code2 className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-muted-foreground">Code</span>
                      <Badge variant="outline" className="text-xs">
                        Line {selectedLine.line}
                      </Badge>
                    </div>
                    <pre className="bg-background/50 p-3 rounded border font-mono text-sm overflow-x-auto">
                      <code className="text-foreground">{lineExp.code}</code>
                    </pre>
                  </Card>

                  {/* Explanation */}
                  <Card className="p-6 bg-gradient-to-br from-card to-muted/20">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-semibold">Explanation</h3>
                    </div>
                    <div className="prose prose-sm max-w-none text-foreground">
                      <p className="leading-relaxed">{lineExp.explanation}</p>
                    </div>
                  </Card>

                  {/* Navigation */}
                  <div className="flex justify-between pt-4 border-t border-editor-border">
                    <Button
                      variant="outline"
                      onClick={() => {
                        const currentFileExp = explanations.find(exp => exp.file === selectedLine.file);
                        const currentIndex = currentFileExp?.lines.findIndex(line => line.line === selectedLine.line) || 0;
                        const prevLine = currentFileExp?.lines[currentIndex - 1];
                        if (prevLine) {
                          setSelectedLine({ file: selectedLine.file, line: prevLine.line });
                        }
                      }}
                      disabled={(() => {
                        const currentFileExp = explanations.find(exp => exp.file === selectedLine.file);
                        const currentIndex = currentFileExp?.lines.findIndex(line => line.line === selectedLine.line) || 0;
                        return currentIndex === 0;
                      })()}
                    >
                      ← Previous
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={() => {
                        const currentFileExp = explanations.find(exp => exp.file === selectedLine.file);
                        const currentIndex = currentFileExp?.lines.findIndex(line => line.line === selectedLine.line) || 0;
                        const nextLine = currentFileExp?.lines[currentIndex + 1];
                        if (nextLine) {
                          setSelectedLine({ file: selectedLine.file, line: nextLine.line });
                        }
                      }}
                      disabled={(() => {
                        const currentFileExp = explanations.find(exp => exp.file === selectedLine.file);
                        const currentIndex = currentFileExp?.lines.findIndex(line => line.line === selectedLine.line) || 0;
                        return currentIndex === (currentFileExp?.lines.length || 1) - 1;
                      })()}
                    >
                      Next →
                    </Button>
                  </div>
                </>
              );
            })()}
          </motion.div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Select a Code Line</h3>
              <p className="text-muted-foreground">
                Choose a line from the sidebar to see its detailed explanation
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explanation;