import React from 'react';
import { FormData, FormSection as FormSectionType } from '../types';
import FormField from './FormField';

interface FormSectionProps {
  section: FormSectionType;
  formData: FormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const FormSection: React.FC<FormSectionProps> = ({ section, formData, onChange }) => {
  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300">
      <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
        <div className="w-1 h-4 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
        {section.title}
      </h3>
      <div className="space-y-3">
        {section.fields.map(field => (
          <FormField
            key={field.name}
            field={field}
            value={formData[field.name]}
            onChange={onChange}
          />
        ))}
      </div>
    </div>
  );
};

export default FormSection;
