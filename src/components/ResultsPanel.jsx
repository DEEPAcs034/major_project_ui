import { AlertTriangle, Activity, Stethoscope, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ResultsPanel({ results }) {
  if (!results) {
    return (
      <div className="glass h-full rounded-2xl flex flex-col items-center justify-center p-8 text-center border border-slate-200/50 dark:border-slate-700/50">
        <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
          <Activity className="w-10 h-10 text-slate-300 dark:text-slate-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">Awaiting Analysis</h3>
        <p className="text-sm text-slate-500 max-w-[250px]">
          Enter your symptoms in the chat to receive a preliminary AI diagnosis.
        </p>
      </div>
    );
  }

  return (
    <div className="glass h-full rounded-2xl flex flex-col overflow-y-auto border border-slate-200/50 dark:border-slate-700/50 hide-scrollbar relative">
      
      {/* Emergency Banner */}
      {results.critical && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500 text-white p-4 flex items-start gap-3 sticky top-0 z-10"
        >
          <AlertTriangle className="shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm">Critical Symptoms Detected</h4>
            <p className="text-xs opacity-90 mt-1">
              Please seek immediate medical attention or call emergency services.
            </p>
          </div>
        </motion.div>
      )}

      <div className="p-5 flex-1 flex flex-col gap-6">
        
        {/* Top Predictions */}
        <div>
          <h3 className="text-sm font-bold uppercase text-slate-500 mb-4 flex items-center gap-2">
            <Activity size={16} className="text-primary" />
            Top Predictions
          </h3>
          <div className="space-y-4">
            {results.diseases.map((disease, index) => (
              <motion.div 
                key={disease.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-sm">{disease.name}</h4>
                  <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded-full">
                    {disease.confidence}% Match
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mb-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${disease.confidence}%` }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                    className={`h-1.5 rounded-full ${index === 0 ? 'bg-primary' : 'bg-slate-400'}`}
                  />
                </div>
                
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {disease.explanation}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Suggested Specialist */}
        <div className="mt-auto pt-4">
          <div className="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-xl p-4 border border-secondary/20 relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
            <div className="absolute -right-4 -top-4 w-16 h-16 bg-secondary/20 rounded-full blur-xl group-hover:bg-secondary/30 transition-colors"></div>
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center gap-2">
              <Stethoscope size={14} className="text-secondary" />
              Suggested Action
            </h3>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium">Consult a {results.specialist}</p>
                <p className="text-xs text-slate-500 mt-1">Find available doctors nearby</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm">
                <ChevronRight size={16} className="text-slate-400 group-hover:text-primary transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-3 text-[10px] text-center text-slate-400 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800">
        This is a preliminary AI-based diagnosis tool. Do not use this for medical emergencies. Always consult a certified healthcare professional.
      </div>
    </div>
  );
}
