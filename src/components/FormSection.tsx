import React from 'react';
import { FormData, FormSection as FormSectionType } from '../types';
import FormField from './FormField';
import { Sparkles } from 'lucide-react';

interface FormSectionProps {
  section: FormSectionType;
  formData: FormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const FormSection: React.FC<FormSectionProps> = ({ section, formData, onChange }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl transition-all duration-300">
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
      
      {/* Main container */}
      <div className="relative backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 border border-white/20 rounded-2xl p-6 group-hover:border-white/40 transition-all duration-300 shadow-xl group-hover:shadow-2xl group-hover:shadow-purple-600/20">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/20 group-hover:border-white/40 transition-all">
          <div className="relative">
            <div className="absolute inset-0 w-2 h-5 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full blur-sm"></div>
            <div className="relative w-1 h-4 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all">
            {section.title}
          </h3>
          <Sparkles className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-all" />
        </div>

        {/* Fields container */}
        <div className="space-y-4">
          {section.fields.map((field, idx) => (
            <div key={field.name} className="animate-fadeIn" style={{ animationDelay: `${idx * 50}ms` }}>
              <FormField
                field={field}
                value={formData[field.name]}
                onChange={onChange}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default FormSection;
