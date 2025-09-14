import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { generateExampleProject } from "@/services/aiService";
import { generateLineExplanations } from "@/utils/generateExplanations";
import { Link } from "react-router-dom";
import { Calendar, Sparkles } from "lucide-react";
import { motion } from 'framer-motion';

interface ProjectFile {
  name: string;
  content: string;
  language: string;
}

interface ProjectData {
  name: string;
  description: string;
  framework: string;
  files: ProjectFile[];
  explanation: Array<{
    file: string;
    lines: Array<{
      line: number;
      code: string;
      explanation: string;
    }>;
  }>;
}

const Index = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [projectData, setProjectData] = useState<ProjectData | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Please enter a prompt",
        description: "Describe what you want to build",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const mockResponse = generateExampleProject(prompt);
      
      // Convert to ProjectData format with explanations
      const explanations = mockResponse.files.map(file => ({
        file: file.name,
        lines: generateLineExplanations(file.content, file.name)
      }));
      
      const project: ProjectData = {
        ...mockResponse,
        explanation: explanations
      };
      
      setProjectData(project);
      
      toast({
        title: "Project Generated! 🎉",
        description: "Generated using fallback system. For AI generation, check your API key.",
      });
    } catch (fallbackError) {
      toast({
        title: "Generation Failed",
        description: "Unable to generate project. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-6 mb-8">
          <div className="flex justify-center mb-4">
            <Link to="/engineers-day">
              <Button variant="outline" className="gap-2">
                <Calendar className="w-4 h-4" />
                Engineers Day 2024 Expo
              </Button>
            </Link>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          >
            Generate & Learn
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Generate complete React projects with AI, explore the code with live preview, 
            and learn with beginner-friendly explanations for every line of code.
          </motion.p>
        </div>

        <div className="space-y-4">
          <Textarea
            placeholder="Describe what you want to build... (e.g., 'a todo app with drag and drop')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px]"
          />
          
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full gap-2"
            size="lg"
          >
            <Sparkles className="w-5 h-5" />
            {isGenerating ? 'Generating...' : 'Generate Project'}
          </Button>
        </div>

        {/* Generated Code Display */}
        {projectData && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 space-y-6"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{projectData.name}</h2>
              <p className="text-gray-600 mb-4">{projectData.description}</p>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                {projectData.framework}
              </div>
            </div>

            <div className="grid gap-6">
              {projectData.files.map((file, index) => (
                <div key={index} className="bg-white rounded-lg border shadow-sm">
                  <div className="px-4 py-3 border-b bg-gray-50 rounded-t-lg">
                    <h3 className="font-semibold text-gray-900">{file.name}</h3>
                  </div>
                  <div className="p-4">
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{file.content}</code>
                    </pre>
                  </div>
                </div>
              ))}
            </div>

            {/* Explanations */}
            {projectData.explanation && (
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">
                  📚 Line-by-Line Explanations
                </h3>
                <div className="space-y-4">
                  {projectData.explanation.map((fileExplanation, fileIndex) => (
                    <div key={fileIndex} className="bg-white rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-3">{fileExplanation.file}</h4>
                      <div className="space-y-2">
                        {fileExplanation.lines.slice(0, 5).map((lineExplanation, lineIndex) => (
                          <div key={lineIndex} className="border-l-4 border-blue-200 pl-4">
                            <div className="font-mono text-sm text-gray-700 bg-gray-100 p-2 rounded">
                              Line {lineExplanation.line}: {lineExplanation.code}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{lineExplanation.explanation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Index;
