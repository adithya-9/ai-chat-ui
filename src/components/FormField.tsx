import React from 'react';
import { FormField as FormFieldType, FormData } from '../types';

interface FormFieldProps {
  field: FormFieldType;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const FormField: React.FC<FormFieldProps> = ({ field, value, onChange }) => {
  const isTextarea = field.type === 'textarea';

  return (
    <div className="group">
      <label className="block text-xs font-semibold text-slate-300 mb-2 group-hover:text-white transition-colors">
        {field.label}
        <span className="text-purple-400 ml-1">•</span>
      </label>
      {isTextarea ? (
        <textarea
          name={field.name}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
          rows={3}
          className="w-full bg-white/5 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none hover:border-white/30 hover:bg-white/[0.07]"
        />
      ) : (
        <input
          type="text"
          name={field.name}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-white/5 backdrop-blur-xl border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07]"
        />
      )}
    </div>
  );
};

export default FormField;
