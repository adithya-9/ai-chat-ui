import React, { useState } from 'react';
import { Download, Copy, Menu, X, Zap, Sparkles, ArrowRight, BookOpen } from 'lucide-react';
import FormSection from './FormSection';
import ChatBot from './ChatBot';
import Alert from './Alert';
import { FormData } from '../types';
import { generateCoverLetter } from '../utils/api';
import { FORM_SECTIONS, INITIAL_FORM_DATA } from '../utils/constants';
import '../utils/scrollbar.css';

const CoverLetterGenerator: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [coverLetter, setCoverLetter] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [chatbotOpen, setChatbotOpen] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerateCoverLetter = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = await generateCoverLetter(formData);
      setCoverLetter(data);
      setSuccess('✨ Cover letter generated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate cover letter');
      console.error('Error generating cover letter:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setSuccess('📋 Copied to clipboard!');
    setTimeout(() => {
      setCopied(false);
      setSuccess('');
    }, 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([coverLetter], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `cover-letter-${formData.candidateName.replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setSuccess('⬇️ Downloaded successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>

        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
      </div>

      <div className="relative z-10 h-screen flex flex-col">
        {/* Header - Premium Design */}
        <header className="backdrop-blur-2xl bg-gradient-to-r from-slate-900/80 to-purple-900/40 border-b border-white/10 px-8 py-6 flex items-center justify-between shadow-2xl">
          <div className="flex-1 flex items-center justify-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-lg opacity-75"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">CoverAI Pro</h1>
              <p className="text-sm text-slate-400 font-medium">✨ AI-Powered Cover Letter Generator</p>
            </div>
          </div>
          <button
            onClick={() => setChatbotOpen(!chatbotOpen)}
            className="relative p-3 group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-100 blur transition-all duration-300"></div>
            <div className="relative bg-slate-900/50 backdrop-blur-xl border border-white/20 rounded-lg p-3 group-hover:border-white/40 transition-all">
              {chatbotOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </div>
          </button>
        </header>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden flex gap-6 p-6">
          {/* Left Panel - Form (Enhanced) */}
          <div className="w-1/3 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            <div className="space-y-4">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-white/20 rounded-2xl p-6 backdrop-blur-xl mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  <h2 className="text-lg font-bold text-white">Your Profile</h2>
                </div>
                <p className="text-xs text-slate-400">Fill in your details to generate personalized cover letters</p>
              </div>

              {FORM_SECTIONS.map((section, idx) => (
                <div key={section.title} className="animate-fadeIn" style={{ animationDelay: `${idx * 100}ms` }}>
                  <FormSection
                    section={section}
                    formData={formData}
                    onChange={handleInputChange}
                  />
                </div>
              ))}

              {/* Generate Button - Premium */}
              <button
                onClick={handleGenerateCoverLetter}
                disabled={loading}
                className="w-full relative group mt-6 overflow-hidden rounded-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl opacity-75 group-hover:opacity-100 blur-lg transition-all duration-300 group-hover:blur-xl"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl opacity-0 group-hover:opacity-20 transition-all"></div>
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform group-hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 shadow-2xl">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Generating Magic...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-6 h-6" />
                      <span>Generate Cover Letter</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Center Panel - Preview (Rampage) */}
          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              
              {/* Main Container */}
              <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 border border-white/20 rounded-3xl p-10 min-h-full shadow-2xl group-hover:border-white/40 transition-all duration-300">
                {/* Alerts */}
                {error && <Alert type="error" message={error} />}
                {success && <Alert type="success" message={success} />}

                {/* Preview Content */}
                {coverLetter ? (
                  <>
                    {/* Document Header */}
                    <div className="mb-8 pb-6 border-b border-white/20">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                        <h3 className="text-lg font-bold text-white">Generated Cover Letter</h3>
                      </div>
                      <p className="text-xs text-slate-400">
                        Created for {formData.candidateName || 'You'} • {new Date().toLocaleDateString()}
                      </p>
                    </div>

                    {/* Document Content */}
                    <div className="prose prose-invert max-w-none mb-8">
                      <div className="whitespace-pre-wrap text-slate-200 leading-relaxed text-sm font-light bg-gradient-to-br from-slate-900/50 to-transparent rounded-2xl p-6 border border-white/10">
                        {coverLetter}
                      </div>
                    </div>

                    {/* Action Buttons - Premium */}
                    <div className="flex gap-3 sticky bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 -m-10 mt-6 rounded-b-3xl">
                      <button
                        onClick={handleCopy}
                        className={`flex-1 relative group/btn overflow-hidden rounded-xl transition-all ${
                          copied
                            ? 'bg-gradient-to-r from-green-600 to-emerald-600'
                            : 'bg-gradient-to-r from-blue-600/50 to-purple-600/50 hover:from-blue-600 hover:to-purple-600'
                        }`}
                      >
                        <div className={`absolute inset-0 blur-lg opacity-0 group-hover/btn:opacity-100 transition-all ${
                          copied ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 'bg-gradient-to-r from-blue-600 to-purple-600'
                        }`}></div>
                        <div className="relative flex items-center justify-center gap-2 px-4 py-3 font-semibold text-white">
                          <Copy className="w-5 h-5" />
                          {copied ? 'Copied!' : 'Copy'}
                        </div>
                      </button>
                      <button
                        onClick={handleDownload}
                        className="flex-1 relative group/btn overflow-hidden rounded-xl bg-gradient-to-r from-pink-600/50 to-orange-600/50 hover:from-pink-600 hover:to-orange-600 transition-all"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-orange-600 blur-lg opacity-0 group-hover/btn:opacity-100 transition-all"></div>
                        <div className="relative flex items-center justify-center gap-2 px-4 py-3 font-semibold text-white">
                          <Download className="w-5 h-5" />
                          Download
                        </div>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                      <div className="relative w-20 h-20 bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-2xl flex items-center justify-center border border-white/20 backdrop-blur-xl">
                        <Zap className="w-10 h-10 text-purple-400 animate-bounce" />
                      </div>
                    </div>
                    <p className="text-white text-lg font-semibold mb-2">Ready to Create Magic?</p>
                    <p className="text-slate-400 text-sm">Fill in your details and watch your personalized cover letter appear here</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Chatbot Panel */}
          <ChatBot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
        </div>
      </div>

      {/* Advanced Animations */}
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
          animation: fadeIn 0.5s ease-out forwards;
          opacity: 0;
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }

        .animate-in {
          animation: slideInRight 0.3s ease-out;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }

        .scrollbar-thumb-slate-700::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(59, 130, 246, 0.5), rgba(147, 51, 234, 0.5));
          border-radius: 3px;
        }

        .scrollbar-thumb-slate-700::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, rgba(59, 130, 246, 0.8), rgba(147, 51, 234, 0.8));
        }

        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }

        /* Glassmorphism effect */
        button:hover {
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3), 0 0 30px rgba(59, 130, 246, 0.2);
        }
      `}</style>
    </div>
  );
};

export default CoverLetterGenerator;
