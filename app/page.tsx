'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ChatSidebar from '@/components/ChatSidebar';
import ChatWindow from '@/components/ChatWindow';
import ChatInput from '@/components/ChatInput';
import { useChat } from '@/hooks/useChat';
import { useTheme } from '@/hooks/useTheme';

export default function Home() {
  const { isDark, toggle: toggleTheme } = useTheme();
  const {
    conversations,
    activeId,
    messages,
    isLoading,
    setActiveId,
    newConversation,
    deleteConversation,
    sendMessage,
  } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="flex-1 flex overflow-hidden">
        <ChatSidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={setActiveId}
          onDelete={deleteConversation}
          onNew={newConversation}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1 flex flex-col">
          <ChatWindow messages={messages} isLoading={isLoading} />
          <ChatInput onSend={sendMessage} isLoading={isLoading} />
        </main>
      </div>
    </div>
  );
}
