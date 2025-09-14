import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Copy, ExternalLink, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export interface ErrorDetails {
  type: 'compile' | 'runtime' | 'network' | 'syntax';
  message: string;
  file?: string;
  line?: number;
  column?: number;
  stack?: string;
  timestamp: Date;
  severity: 'error' | 'warning' | 'info';
}

interface ErrorPreviewProps {
  errors: ErrorDetails[];
  onClearErrors?: () => void;
  onRetry?: () => void;
  className?: string;
}

const ErrorPreview: React.FC<ErrorPreviewProps> = ({
  errors,
  onClearErrors,
  onRetry,
  className = ''
}) => {
  const copyErrorToClipboard = (error: ErrorDetails) => {
    const errorText = `
Type: ${error.type}
Severity: ${error.severity}
Message: ${error.message}
${error.file ? `File: ${error.file}` : ''}
${error.line ? `Line: ${error.line}` : ''}
${error.column ? `Column: ${error.column}` : ''}
${error.stack ? `Stack: ${error.stack}` : ''}
Timestamp: ${error.timestamp.toISOString()}
    `.trim();
    
    navigator.clipboard.writeText(errorText).catch(console.error);
  };

  const copyAllErrors = () => {
    const allErrorsText = errors.map((error, index) => `
--- Error ${index + 1} ---
${copyErrorToClipboard}
    `).join('\n');
    
    navigator.clipboard.writeText(allErrorsText).catch(console.error);
  };

  const getErrorIcon = (type: string) => {
    switch (type) {
      case 'compile':
        return '🔧';
      case 'runtime':
        return '⚡';
      case 'network':
        return '🌐';
      case 'syntax':
        return '📝';
      default:
        return '❌';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error':
        return 'destructive';
      case 'warning':
        return 'secondary';
      case 'info':
        return 'outline';
      default:
        return 'destructive';
    }
  };

  if (errors.length === 0) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className={`space-y-4 ${className}`}
      >
        {/* Error Summary Header */}
        <Card className="border-destructive/50 bg-destructive/5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <CardTitle className="text-destructive">
                  {errors.length} Error{errors.length > 1 ? 's' : ''} Detected
                </CardTitle>
              </div>
              <div className="flex items-center gap-2">
                {onRetry && (
                  <Button onClick={onRetry} variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Retry
                  </Button>
                )}
                <Button onClick={copyAllErrors} variant="outline" size="sm">
                  <Copy className="h-4 w-4 mr-1" />
                  Copy All
                </Button>
                {onClearErrors && (
                  <Button onClick={onClearErrors} variant="outline" size="sm">
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                )}
              </div>
            </div>
            <CardDescription>
              Issues found in your generated code. Review and fix these errors to ensure proper functionality.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Individual Error Cards */}
        <div className="space-y-3">
          {errors.map((error, index) => (
            <motion.div
              key={`${error.timestamp.getTime()}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-l-4 border-l-destructive">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{getErrorIcon(error.type)}</div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant={getSeverityColor(error.severity) as any}>
                            {error.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="font-mono text-xs">
                            {error.type}
                          </Badge>
                          {error.file && (
                            <Badge variant="outline" className="font-mono text-xs">
                              {error.file}
                              {error.line && `:${error.line}`}
                              {error.column && `:${error.column}`}
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-base leading-relaxed">
                          {error.message}
                        </CardTitle>
                      </div>
                    </div>
                    <Button
                      onClick={() => copyErrorToClipboard(error)}
                      variant="ghost"
                      size="sm"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                {error.stack && (
                  <CardContent className="pt-0">
                    <Separator className="mb-3" />
                    <details className="space-y-2">
                      <summary className="cursor-pointer text-sm font-medium hover:text-primary">
                        View Stack Trace
                      </summary>
                      <div className="bg-muted p-3 rounded-md border text-xs font-mono overflow-auto max-h-32">
                        <pre className="whitespace-pre-wrap text-muted-foreground">
                          {error.stack}
                        </pre>
                      </div>
                    </details>
                  </CardContent>
                )}

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {error.timestamp.toLocaleTimeString()}
                    </span>
                    {error.file && (
                      <Button variant="ghost" size="sm" className="h-auto p-1">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Open File
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Error Statistics */}
        <Card className="bg-muted/20">
          <CardContent className="pt-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-destructive">
                  {errors.filter(e => e.severity === 'error').length}
                </div>
                <div className="text-xs text-muted-foreground">Errors</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-500">
                  {errors.filter(e => e.severity === 'warning').length}
                </div>
                <div className="text-xs text-muted-foreground">Warnings</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-500">
                  {errors.filter(e => e.severity === 'info').length}
                </div>
                <div className="text-xs text-muted-foreground">Info</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">
                  {new Set(errors.map(e => e.file)).size}
                </div>
                <div className="text-xs text-muted-foreground">Files</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

export default ErrorPreview;
