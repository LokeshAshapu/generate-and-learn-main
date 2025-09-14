import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronRight, FileCode, Lightbulb, Code2, BookOpen, Zap, Target, HelpCircle } from 'lucide-react';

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

interface BeginnerExplanationProps {
  explanations: FileExplanation[];
}

const BeginnerExplanation: React.FC<BeginnerExplanationProps> = ({ explanations }) => {
  const [expandedFiles, setExpandedFiles] = useState<Set<string>>(
    new Set(explanations.slice(0, 1).map(exp => exp.file))
  );
  const [selectedLine, setSelectedLine] = useState<{file: string, line: number} | null>(null);
  const [showKeywords, setShowKeywords] = useState(true);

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

  const getDifficultyInfo = (difficulty: 'beginner' | 'intermediate' | 'advanced') => {
    switch (difficulty) {
      case 'beginner':
        return { 
          label: '🌱 Beginner Friendly', 
          variant: 'secondary' as const, 
          description: 'Perfect for someone just starting to learn programming!',
          color: 'text-green-600'
        };
      case 'intermediate':
        return { 
          label: '🌿 Intermediate', 
          variant: 'default' as const, 
          description: 'You might need some basic programming knowledge for this.',
          color: 'text-yellow-600'
        };
      case 'advanced':
        return { 
          label: '🌳 Advanced', 
          variant: 'destructive' as const, 
          description: 'This is more complex - don\'t worry if it seems confusing at first!',
          color: 'text-red-600'
        };
    }
  };

  if (explanations.length === 0) {
    return (
      <div className="flex items-center justify-center h-full bg-background/50">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Ready to Learn? 🎓</h3>
          <p className="text-muted-foreground">Generate a project to see step-by-step code explanations designed for beginners!</p>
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
          <h3 className="font-semibold text-foreground">Learn Step by Step 📚</h3>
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
                      {fileExp.lines.length} lines to learn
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
                    {fileExp.lines.map((line) => {
                      const difficultyInfo = getDifficultyInfo(line.difficulty);
                      return (
                        <Button
                          key={`${fileExp.file}-${line.line}`}
                          variant="ghost"
                          size="sm"
                          className={`w-full justify-start text-xs p-2 h-auto ${
                            selectedLine?.file === fileExp.file && selectedLine?.line === line.line
                              ? 'bg-primary/10 text-primary border border-primary/20'
                              : 'text-muted-foreground hover:bg-muted/50'
                          }`}
                          onClick={() => setSelectedLine({ file: fileExp.file, line: line.line })}
                        >
                          <div className="flex items-center gap-2 w-full">
                            <Badge variant="outline" className="text-xs px-1">
                              {line.line}
                            </Badge>
                            <span className={`text-xs ${difficultyInfo.color}`}>
                              {difficultyInfo.label.split(' ')[0]}
                            </span>
                            <span className="truncate font-mono flex-1 text-left">
                              {line.code.trim().slice(0, 15)}...
                            </span>
                          </div>
                        </Button>
                      );
                    })}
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
              
              const difficultyInfo = getDifficultyInfo(lineExp.difficulty);
              
              return (
                <>
                  {/* Header */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <FileCode className="w-6 h-6 text-primary" />
                      <h2 className="text-xl font-semibold">{selectedLine.file}</h2>
                      <Badge variant={difficultyInfo.variant}>
                        {difficultyInfo.label}
                      </Badge>
                      {lineExp.concept && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          <Target className="w-3 h-3 mr-1" />
                          {lineExp.concept}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>Line {selectedLine.line}</span>
                      <span>•</span>
                      <span>{difficultyInfo.description}</span>
                    </div>
                  </div>

                  {/* Code Block */}
                  <Card className="border-l-4 border-l-primary">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-muted-foreground" />
                        <CardTitle className="text-base">The Code</CardTitle>
                        <Badge variant="outline">Line {selectedLine.line}</Badge>
                      </div>
                      <CardDescription>
                        This is what the computer will read and execute
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <pre className="bg-muted/50 p-4 rounded-lg border font-mono text-sm overflow-x-auto">
                        <code className="text-foreground">{lineExp.code}</code>
                      </pre>
                    </CardContent>
                  </Card>

                  {/* Explanation */}
                  <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-blue-600" />
                        <CardTitle className="text-blue-800">What This Means (In Simple Terms)</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-sm max-w-none">
                        <p className="leading-relaxed text-blue-900 text-base">
                          {lineExp.explanation}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Keywords & Concepts */}
                  {showKeywords && lineExp.keywords.length > 0 && (
                    <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Zap className="w-5 h-5 text-green-600" />
                            <CardTitle className="text-green-800">Key Programming Terms</CardTitle>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowKeywords(!showKeywords)}
                          >
                            <HelpCircle className="w-4 h-4" />
                          </Button>
                        </div>
                        <CardDescription className="text-green-700">
                          Important words and concepts to remember
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {lineExp.keywords.map((keyword, idx) => (
                            <Badge 
                              key={idx} 
                              variant="outline" 
                              className="bg-white text-green-700 border-green-300"
                            >
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Navigation */}
                  <div className="flex justify-between pt-4 border-t border-border">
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
                      ← Previous Line
                    </Button>
                    
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      <span>Learning Progress:</span>
                      <Badge variant="secondary">
                        {(() => {
                          const currentFileExp = explanations.find(exp => exp.file === selectedLine.file);
                          const currentIndex = currentFileExp?.lines.findIndex(line => line.line === selectedLine.line) || 0;
                          const total = currentFileExp?.lines.length || 1;
                          return `${currentIndex + 1} / ${total}`;
                        })()}
                      </Badge>
                    </div>
                    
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
                      Next Line →
                    </Button>
                  </div>
                </>
              );
            })()}
          </motion.div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Ready to Start Learning? 🚀</h3>
              <p className="text-muted-foreground mb-4">
                Choose any line of code from the sidebar to see a beginner-friendly explanation that breaks down exactly what it does!
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  💡 <strong>Tip:</strong> Start with the first file and work your way through each line. 
                  Don't worry if something seems confusing - that's totally normal when learning to code!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BeginnerExplanation;
