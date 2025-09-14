import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Code2, Play, BookOpen, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import CodeEditor from './CodeEditor';
import LivePreview from './LivePreview';
import BeginnerExplanation from './BeginnerExplanation';

interface ProjectData {
  name: string;
  description: string;
  framework: string;
  files: Array<{
    name: string;
    content: string;
    language: string;
  }>;
  explanation: Array<{
    file: string;
    lines: Array<{
      line: number;
      code: string;
      explanation: string;
    }>;
  }>;
}

interface ShowcaseTabsProps {
  projectData: ProjectData;
  onDownload: () => void;
}

const ShowcaseTabs = ({ projectData, onDownload }: ShowcaseTabsProps) => {
  const [activeTab, setActiveTab] = useState('code');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const copyToClipboard = async (content: string, fileName: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedFile(fileName);
      setTimeout(() => setCopiedFile(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-[800px] bg-card border border-editor-border rounded-xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-editor-border bg-gradient-to-r from-card to-muted/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-semibold text-foreground">{projectData.name}</h2>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                {projectData.framework}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{projectData.description}</p>
          </div>
          <Button 
            onClick={onDownload}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Download className="w-4 h-4 mr-2" />
            Download ZIP
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <div className="px-4 py-2 border-b border-editor-border bg-muted/30">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-background/50">
            <TabsTrigger 
              value="code" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Code2 className="w-4 h-4" />
              Code
            </TabsTrigger>
            <TabsTrigger 
              value="preview" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Play className="w-4 h-4" />
              Preview
            </TabsTrigger>
            <TabsTrigger 
              value="explanation" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <BookOpen className="w-4 h-4" />
              Explanation
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-hidden min-h-[700px]">
          <TabsContent value="code" className="h-full min-h-[700px] mt-0 data-[state=active]:flex">
            <div className="w-full h-full min-h-[700px] flex">
              {/* File Tree */}
              <div className="w-64 border-r border-editor-border bg-muted/30 p-4 overflow-y-auto">
                <h3 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                  Project Files
                </h3>
                <div className="space-y-1">
                  {projectData.files.map((file, index) => (
                    <motion.div
                      key={file.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group flex items-center justify-between p-2 hover:bg-background rounded-lg cursor-pointer transition-colors"
                    >
                      <span className="text-sm font-mono text-foreground truncate">
                        {file.name}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 h-auto"
                        onClick={() => copyToClipboard(file.content, file.name)}
                      >
                        {copiedFile === file.name ? (
                          <Check className="w-3 h-3 text-green-500" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Code Editor */}
              <div className="flex-1">
                <CodeEditor files={projectData.files} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="h-full min-h-[700px] mt-0 data-[state=active]:flex">
            <LivePreview files={projectData.files} />
          </TabsContent>

          <TabsContent value="explanation" className="h-full min-h-[700px] mt-0 data-[state=active]:flex">
            <BeginnerExplanation explanations={projectData.explanation} />
          </TabsContent>
        </div>
      </Tabs>
    </motion.div>
  );
};

export default ShowcaseTabs;