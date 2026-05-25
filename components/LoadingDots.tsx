'use client';

import { motion } from 'framer-motion';

export default function LoadingDots() {
  return (
    <div className="flex gap-1 px-4 py-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }}
          className="w-2 h-2 rounded-full bg-gray-400"
        />
      ))}
    </div>
  );
}
