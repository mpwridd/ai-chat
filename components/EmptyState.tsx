'use client';

import { motion } from 'framer-motion';
import { Bot, Sparkles } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center"
        >
          <Bot size={40} className="text-white" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">
          AI Chat Assistant
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Start a conversation with Mimo V2.5 Pro. Ask anything — code, writing, analysis, creative ideas.
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Explain quantum computing', 'Write a Python script', 'Help me brainstorm'].map((suggestion) => (
            <span
              key={suggestion}
              className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full border border-gray-200 dark:border-gray-700"
            >
              <Sparkles size={12} className="inline mr-1" />
              {suggestion}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
