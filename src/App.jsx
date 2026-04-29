import { useState, useEffect } from 'react';
import { Moon, Sun, ShieldAlert } from 'lucide-react';
import ChatInterface from './components/ChatInterface';
import SymptomTags from './components/SymptomTags';
import ResultsPanel from './components/ResultsPanel';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Hello! I am MedGraphAI Assistant. Please describe your symptoms in detail so I can help analyze them.' }
  ]);
  const [symptoms, setSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Toggle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSendMessage = (text) => {
    const newUserMsg = { id: Date.now(), sender: 'user', text };
    setMessages((prev) => [...prev, newUserMsg]);
    setIsTyping(true);

    // Simulate AI Processing
    setTimeout(() => {
      // Dummy logic for extracting symptoms and generating results based on keywords
      const lowerText = text.toLowerCase();
      let newSymptoms = [...symptoms];
      let hasCritical = false;

      if (lowerText.includes('headache') || lowerText.includes('fever')) {
        newSymptoms.push('Headache', 'Fever');
      }
      if (lowerText.includes('chest pain') || lowerText.includes('shortness of breath')) {
        newSymptoms.push('Chest Pain', 'Shortness of Breath');
        hasCritical = true;
      }

      newSymptoms = [...new Set(newSymptoms)]; // unique
      
      const newAiMsg = { 
        id: Date.now() + 1, 
        sender: 'ai', 
        text: 'I have analyzed your symptoms. Please review the extracted symptoms and the preliminary predictions on the right.' 
      };
      
      setMessages((prev) => [...prev, newAiMsg]);
      setSymptoms(newSymptoms);
      setIsTyping(false);

      if (newSymptoms.length > 0) {
        setResults({
          critical: hasCritical,
          diseases: [
            { name: hasCritical ? 'Myocardial Infarction' : 'Viral Infection', confidence: 85, explanation: 'Symptoms align with common viral patterns.' },
            { name: hasCritical ? 'Angina Pectoris' : 'Migraine', confidence: 60, explanation: 'Secondary match based on reported discomfort.' },
            { name: hasCritical ? 'Pulmonary Embolism' : 'Tension Headache', confidence: 35, explanation: 'Less likely, but cannot be ruled out entirely.' }
          ],
          specialist: hasCritical ? 'Cardiologist' : 'General Physician'
        });
      }
    }, 2500);
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* Header */}
      <header className="glass-panel sticky top-0 z-50 px-6 py-4 flex justify-between items-center rounded-b-2xl mx-2 md:mx-6 mt-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg">
            <ShieldAlert className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              MedGraphAI
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Intelligent Health Assistant</p>
          </div>
        </div>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)] min-h-[600px]">
          
          {/* Left Column: Chat & Symptoms */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4 h-full">
            <AnimatePresence>
              {symptoms.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="shrink-0"
                >
                  <SymptomTags symptoms={symptoms} onRemove={(sym) => setSymptoms(symptoms.filter(s => s !== sym))} />
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="flex-1 min-h-0 relative">
              <ChatInterface 
                messages={messages} 
                isTyping={isTyping} 
                onSendMessage={handleSendMessage} 
              />
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-5 xl:col-span-4 h-full hidden lg:block">
            <ResultsPanel results={results} />
          </div>
        </div>

        {/* Mobile Results Sheet (could be implemented as a drawer/modal, but for now we just stack it) */}
        <div className="lg:hidden mt-6">
          <ResultsPanel results={results} />
        </div>
      </main>
    </div>
  );
}

export default App;
