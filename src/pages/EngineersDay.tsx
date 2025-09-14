import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Rocket, 
  Zap, 
  Cog, 
  Globe, 
  Brain, 
  Car, 
  Smartphone,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  Calendar,
  Users,
  Award,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Innovation {
  id: number;
  title: string;
  description: string;
  category: string;
  year: number;
  icon: React.ReactNode;
  impact: string;
  stats: { label: string; value: string }[];
  color: string;
}

const EngineersDay = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const innovations: Innovation[] = [
    {
      id: 1,
      title: "Artificial Intelligence Revolution",
      description: "Machine learning and AI transforming industries worldwide",
      category: "AI/ML",
      year: 2024,
      icon: <Brain className="w-8 h-8" />,
      impact: "Revolutionizing healthcare, finance, and automation",
      stats: [
        { label: "Global AI Market", value: "$184B" },
        { label: "Jobs Created", value: "2.3M" },
        { label: "Efficiency Gain", value: "40%" }
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 2,
      title: "Quantum Computing Breakthrough",
      description: "Next-generation computing solving complex problems",
      category: "Computing",
      year: 2024,
      icon: <Cpu className="w-8 h-8" />,
      impact: "Advancing cryptography, drug discovery, and optimization",
      stats: [
        { label: "Processing Speed", value: "1000x" },
        { label: "Research Investment", value: "$25B" },
        { label: "Patents Filed", value: "15K" }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: "Sustainable Energy Solutions",
      description: "Clean energy technologies for a greener future",
      category: "Energy",
      year: 2024,
      icon: <Zap className="w-8 h-8" />,
      impact: "Reducing carbon emissions and energy costs",
      stats: [
        { label: "CO2 Reduction", value: "30%" },
        { label: "Cost Savings", value: "45%" },
        { label: "Global Adoption", value: "85 Countries" }
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 4,
      title: "Space Exploration Technology",
      description: "Advanced propulsion and satellite systems",
      category: "Aerospace",
      year: 2024,
      icon: <Rocket className="w-8 h-8" />,
      impact: "Enabling Mars missions and global connectivity",
      stats: [
        { label: "Missions Launched", value: "150+" },
        { label: "Satellites Deployed", value: "5000+" },
        { label: "Coverage Area", value: "Global" }
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "Autonomous Vehicle Systems",
      description: "Self-driving technology revolutionizing transportation",
      category: "Automotive",
      year: 2024,
      icon: <Car className="w-8 h-8" />,
      impact: "Improving road safety and reducing traffic",
      stats: [
        { label: "Accident Reduction", value: "90%" },
        { label: "Fuel Efficiency", value: "35%" },
        { label: "Test Miles", value: "50M+" }
      ],
      color: "from-indigo-500 to-purple-500"
    },
    {
      id: 6,
      title: "IoT & Smart Cities",
      description: "Connected devices creating intelligent urban environments",
      category: "IoT",
      year: 2024,
      icon: <Globe className="w-8 h-8" />,
      impact: "Optimizing city resources and citizen services",
      stats: [
        { label: "Connected Devices", value: "50B+" },
        { label: "Cities Deployed", value: "1000+" },
        { label: "Energy Savings", value: "25%" }
      ],
      color: "from-teal-500 to-blue-500"
    }
  ];

  const categories = ['all', 'AI/ML', 'Computing', 'Energy', 'Aerospace', 'Automotive', 'IoT'];

  const filteredInnovations = selectedCategory === 'all' 
    ? innovations 
    : innovations.filter(item => item.category === selectedCategory);

  useEffect(() => {
    if (isAutoPlay) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % filteredInnovations.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isAutoPlay, filteredInnovations.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredInnovations.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + filteredInnovations.length) % filteredInnovations.length);
  };

  const currentInnovation = filteredInnovations[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white"
      >
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-6 py-16">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <Cog className="w-12 h-12 animate-spin" />
              <Calendar className="w-8 h-8" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent"
            >
              Engineers Day 2024
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Model Expo: Innovations Shaping Tomorrow
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4 text-sm"
            >
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Users className="w-4 h-4 mr-2" />
                500+ Engineers
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Award className="w-4 h-4 mr-2" />
                50+ Innovations
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Lightbulb className="w-4 h-4 mr-2" />
                Future Tech
              </Badge>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Category Filter */}
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentSlide(0);
              }}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Main Presentation */}
      <div className="container mx-auto px-6 pb-16">
        <div className="relative">
          {/* Slide Controls */}
          <div className="flex justify-center items-center gap-4 mb-8">
            <Button variant="outline" size="sm" onClick={prevSlide}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-white text-sm">
                {currentSlide + 1} / {filteredInnovations.length}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAutoPlay(!isAutoPlay)}
              >
                {isAutoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
            </div>
            <Button variant="outline" size="sm" onClick={nextSlide}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Innovation Showcase */}
          <AnimatePresence mode="wait">
            {currentInnovation && (
              <motion.div
                key={currentInnovation.id}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 text-white overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${currentInnovation.color}`}></div>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-r ${currentInnovation.color}`}>
                          {currentInnovation.icon}
                        </div>
                        <div>
                          <CardTitle className="text-2xl md:text-3xl mb-2">
                            {currentInnovation.title}
                          </CardTitle>
                          <Badge variant="secondary" className="mb-2">
                            {currentInnovation.category} • {currentInnovation.year}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <CardDescription className="text-lg text-slate-300">
                      {currentInnovation.description}
                    </CardDescription>
                    
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <h4 className="font-semibold mb-2 text-blue-300">Impact & Applications:</h4>
                      <p className="text-slate-300">{currentInnovation.impact}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {currentInnovation.stats.map((stat, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                          className="bg-slate-800/50 rounded-lg p-4 text-center"
                        >
                          <div className="text-2xl font-bold text-blue-300 mb-1">
                            {stat.value}
                          </div>
                          <div className="text-sm text-slate-400">
                            {stat.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-8 gap-2">
            {filteredInnovations.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide 
                    ? 'bg-blue-500 scale-125' 
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-700 py-8">
        <div className="container mx-auto px-6 text-center text-slate-400">
          <p className="mb-2">Engineers Day Model Expo 2024</p>
          <p className="text-sm">Celebrating Innovation • Inspiring Tomorrow • Building the Future</p>
        </div>
      </footer>
    </div>
  );
};

export default EngineersDay;
