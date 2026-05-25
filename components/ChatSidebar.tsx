'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageSquare, Trash2, X } from 'lucide-react';
import { Conversation } from '@/lib/types';

interface ChatSidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatSidebar({ conversations, activeId, onSelect, onDelete, onNew, isOpen, onClose }: ChatSidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed md:relative z-50 md:z-auto h-full w-72 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="p-4 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800 dark:text-gray-200">Conversations</h2>
          <button onClick={onClose} className="md:hidden p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg">
            <X size={18} />
          </button>
        </div>

        <button
          onClick={onNew}
          className="mx-4 mb-3 flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:opacity-90 transition-opacity font-medium"
        >
          <Plus size={18} />
          New Chat
        </button>

        <div className="flex-1 overflow-y-auto px-2 space-y-1">
          <AnimatePresence>
            {conversations.map((conv) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
                  activeId === conv.id
                    ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
                onClick={() => { onSelect(conv.id); onClose(); }}
              >
                <MessageSquare size={16} className="shrink-0" />
                <span className="truncate flex-1 text-sm">{conv.title}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(conv.id); }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all"
                >
                  <Trash2 size={14} className="text-red-500" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {conversations.length === 0 && (
            <p className="text-center text-gray-400 dark:text-gray-600 text-sm mt-8">No conversations yet</p>
          )}
        </div>
      </motion.aside>
    </>
  );
}
