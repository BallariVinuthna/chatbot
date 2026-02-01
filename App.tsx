
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Role } from './types';
import { geminiService } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    const botMsgId = (Date.now() + 1).toString();
    const botMsg: Message = {
      id: botMsgId,
      role: Role.MODEL,
      content: '',
      timestamp: new Date(),
      isStreaming: true,
    };

    setMessages(prev => [...prev, botMsg]);

    try {
      let fullResponse = '';
      const stream = geminiService.streamChat(text);
      
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => 
          prev.map(m => m.id === botMsgId ? { ...m, content: fullResponse } : m)
        );
      }

      setMessages(prev => 
        prev.map(m => m.id === botMsgId ? { ...m, isStreaming: false } : m)
      );
    } catch (error) {
      console.error(error);
      setMessages(prev => 
        prev.map(m => m.id === botMsgId ? { ...m, content: "I encountered an error. Please try again.", isStreaming: false } : m)
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([]);
    geminiService.resetChat();
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-slate-900 text-slate-200">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Gemini Pulse</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">AI Powered Assistant</p>
          </div>
        </div>
        <button 
          onClick={handleReset}
          className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
        >
          Clear Chat
        </button>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto custom-scrollbar px-4 py-8 md:px-0">
        <div className="max-w-3xl mx-auto space-y-8">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-6">
              <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-white">How can I help you today?</h2>
                <p className="text-slate-400 max-w-sm mx-auto">
                  Experience the next generation of conversational AI with Gemini Pulse. 
                  Ask me anything from coding bugs to creative writing.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-lg mt-8">
                {['Explain quantum computing', 'Write a Python script', 'Plan a travel itinerary', 'Summarize a long text'].map(suggestion => (
                  <button 
                    key={suggestion}
                    onClick={() => handleSendMessage(suggestion)}
                    className="p-3 text-sm text-left bg-slate-800/40 hover:bg-slate-800 border border-slate-700 rounded-xl transition-all hover:scale-[1.02]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="p-4 md:pb-8 border-t border-slate-800 bg-slate-900/80 backdrop-blur-xl">
        <div className="max-w-3xl mx-auto relative">
          <ChatInput onSend={handleSendMessage} disabled={isLoading} />
          <p className="text-[10px] text-center mt-3 text-slate-500 uppercase tracking-widest">
            Powered by Google Gemini 3 Flash
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
