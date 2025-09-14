import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Wand2, Sparkles, Code2, Rocket } from 'lucide-react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  disabled?: boolean;
}

const PromptInput = ({ onGenerate, isGenerating, disabled = false }: PromptInputProps) => {
  const [prompt, setPrompt] = useState('');

  const examplePrompts = [
    "Build a React todo app with drag and drop functionality",
    "Create a weather dashboard with charts and animations",
    "Make a portfolio website with dark mode toggle",
    "Build a chat interface with real-time messaging UI"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
            <Code2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AI Code Writer
          </h1>
        </motion.div>
        <p className="text-xl text-muted-foreground">
          Transform your ideas into complete, runnable projects in seconds
        </p>
      </div>

      <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-editor-border">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the app you want to build... (e.g., 'Create a React todo app with dark mode')"
              className="min-h-[120px] text-lg bg-editor-bg border-editor-border focus:border-primary resize-none"
              disabled={isGenerating}
            />
            <div className="absolute top-2 right-2">
              <Sparkles className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Button 
              onClick={handleSubmit}
              disabled={isGenerating || !prompt.trim() || disabled}
              className="px-8 py-3 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50"
            >
              {isGenerating ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="flex items-center gap-2"
                >
                  <Wand2 className="w-5 h-5" />
                  Generating...
                </motion.div>
              ) : (
                <div className="flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  Generate Project
                </div>
              )}
            </Button>
            
            <div className="text-sm text-muted-foreground">
              Press <kbd className="px-2 py-1 bg-muted rounded text-xs">Cmd+Enter</kbd> to generate
            </div>
          </div>
        </form>

        <div className="mt-6">
          <p className="text-sm font-medium text-muted-foreground mb-3">Try these examples:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {examplePrompts.map((example, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onClick={() => setPrompt(example)}
                className="text-left p-3 bg-muted/50 hover:bg-muted rounded-lg text-sm transition-colors border border-transparent hover:border-primary/20"
                disabled={isGenerating}
              >
                {example}
              </motion.button>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default PromptInput;