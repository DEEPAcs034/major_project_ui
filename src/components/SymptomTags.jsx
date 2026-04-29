import { X, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SymptomTags({ symptoms, onRemove }) {
  if (!symptoms || symptoms.length === 0) return null;

  return (
    <div className="glass p-3 rounded-2xl flex items-center gap-2 flex-wrap">
      <div className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1 ml-1 mr-2">
        <Tag size={12} />
        Extracted:
      </div>
      {symptoms.map((sym) => (
        <motion.div
          key={sym}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="flex items-center gap-1 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-medium border border-blue-200 dark:border-blue-800/50"
        >
          {sym}
          <button 
            onClick={() => onRemove(sym)}
            className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5 transition-colors"
          >
            <X size={12} />
          </button>
        </motion.div>
      ))}
    </div>
  );
}
