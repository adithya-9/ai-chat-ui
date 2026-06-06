import React, { useState } from 'react';
import { Download, Copy, Menu, X, Zap } from 'lucide-react';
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
      setSuccess('Cover letter generated successfully!');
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
    setSuccess('Copied to clipboard!');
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
    setSuccess('Downloaded successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 h-screen flex flex-col">
        {/* Header */}
        <header className="backdrop-blur-md bg-slate-900/40 border-b border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CoverAI Pro</h1>
              <p className="text-xs text-slate-400">AI-Powered Cover Letter Generator</p>
            </div>
          </div>
          <button
            onClick={() => setChatbotOpen(!chatbotOpen)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
            aria-label="Toggle chat"
          >
            {chatbotOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </header>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden flex gap-6 p-6">
          {/* Left Panel - Form */}
          <div className="w-1/3 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            <div className="space-y-4">
              {FORM_SECTIONS.map(section => (
                <FormSection
                  key={section.title}
                  section={section}
                  formData={formData}
                  onChange={handleInputChange}
                />
              ))}

              {/* Generate Button */}
              <button
                onClick={handleGenerateCoverLetter}
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/50"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Generate Cover Letter
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 min-h-full">
              {/* Alerts */}
              {error && <Alert type="error" message={error} />}
              {success && <Alert type="success" message={success} />}

              {/* Preview Content */}
              {coverLetter ? (
                <>
                  <div className="prose prose-invert max-w-none mb-6">
                    <div className="whitespace-pre-wrap text-slate-300 leading-relaxed text-sm">
                      {coverLetter}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 sticky bottom-0 bg-slate-900/40 backdrop-blur-md p-4 -m-8 mt-6 rounded-b-2xl border-t border-white/10">
                    <button
                      onClick={handleCopy}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        copied
                          ? 'bg-green-500/30 text-green-200 border border-green-500/50'
                          : 'bg-blue-500/20 text-blue-200 border border-blue-500/50 hover:bg-blue-500/30'
                      }`}
                    >
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium bg-purple-500/20 text-purple-200 border border-purple-500/50 hover:bg-purple-500/30 transition-all duration-200"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-4">
                    <Zap className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-400 mb-2">Your cover letter will appear here</p>
                  <p className="text-xs text-slate-500">Fill in your details and click "Generate Cover Letter"</p>
                </div>
              )}
            </div>
          </div>

          {/* Chatbot Panel */}
          <ChatBot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
        </div>
      </div>
    </div>
  );
};

export default CoverLetterGenerator;
