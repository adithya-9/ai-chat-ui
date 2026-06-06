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
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">
        {field.label}
      </label>
      {isTextarea ? (
        <textarea
          name={field.name}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
          rows={3}
          className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all duration-200 resize-none"
        />
      ) : (
        <input
          type="text"
          name={field.name}
          placeholder={field.placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all duration-200"
        />
      )}
    </div>
  );
};

export default FormField;
