import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Sparkles, Bot } from 'lucide-react';
import { Message } from '../types';
import { askAssistant } from '../utils/api';

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_MESSAGE: Message = {
  id: '1',
  role: 'assistant',
  text: '✨ Hey there! I\'m your AI Cover Letter Assistant. I can help you with writing tips, cover letter optimization, interview preparation, and career advice. What can I help you with today?',
  timestamp: new Date(),
};

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const text = await askAssistant(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: text,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: '⚠️ Sorry, I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed right-0 top-0 h-screen w-96 bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 border-l border-white/20 backdrop-blur-2xl flex flex-col transition-transform duration-300 z-50 shadow-2xl ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      style={{
        boxShadow: isOpen ? '-30px 0 80px rgba(0, 0, 0, 0.6), -10px 0 40px rgba(147, 51, 234, 0.2)' : 'none',
      }}
    >
      {/* Header - Premium */}
      <div className="flex items-center justify-between p-5 border-b border-white/20 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur-lg opacity-50"></div>
            <div className="relative w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <h2 className="text-white font-bold text-base">AI Assistant</h2>
            <p className="text-xs text-slate-400">Career Expert 🚀</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg transition-all duration-200 hover:shadow-lg"
          aria-label="Close chat"
        >
          <X className="w-5 h-5 text-slate-400 hover:text-white" />
        </button>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent">
        {messages.map((message, idx) => (
          <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`} style={{ animationDelay: `${idx * 50}ms` }}>
            <div
              className={`max-w-xs px-4 py-3 rounded-2xl text-sm backdrop-blur-xl transition-all duration-300 hover:shadow-lg ${
                message.role === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none shadow-lg hover:from-blue-700 hover:to-purple-700'
                  : 'bg-white/10 text-slate-100 border border-white/20 rounded-bl-none hover:bg-white/15 hover:border-white/40'
              }`}
            >
              <p className="leading-relaxed font-medium">{message.text}</p>
              <p className="text-xs mt-2 opacity-70 font-medium">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white/10 border border-white/20 backdrop-blur-xl px-4 py-3 rounded-2xl rounded-bl-none">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce"></div>
                <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Container - Premium */}
      <div className="border-t border-white/20 p-5 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent backdrop-blur-xl">
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyPress={e => {
              if (e.key === 'Enter' && !loading) {
                handleSendMessage();
              }
            }}
            placeholder="Ask me anything..."
            disabled={loading}
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/20 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 disabled:opacity-50 hover:border-white/30 hover:bg-white/[0.12]"
          />
          <button
            onClick={handleSendMessage}
            disabled={loading || !input.trim()}
            className="relative p-3 rounded-xl group disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-100 blur transition-all duration-300 group-hover:blur-md"></div>
            <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl p-3 transition-all flex items-center justify-center">
              <Send className="w-5 h-5" />
            </div>
          </button>
        </div>
        <p className="text-xs text-slate-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span className="font-medium">Ask about cover letters, interviews & career advice!</span>
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
          opacity: 0;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thumb-purple-600::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(147, 51, 234, 0.6), rgba(59, 130, 246, 0.6));
          border-radius: 3px;
        }

        .scrollbar-thumb-purple-600::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(147, 51, 234, 0.9), rgba(59, 130, 246, 0.9));
        }

        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>
    </div>
  );
};

export default ChatBot;
