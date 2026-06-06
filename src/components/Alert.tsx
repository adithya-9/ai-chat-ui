import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface AlertProps {
  type: 'error' | 'success';
  message: string;
}

const Alert: React.FC<AlertProps> = ({ type, message }) => {
  const isError = type === 'error';
  const Icon = isError ? AlertCircle : CheckCircle2;
  const bgColor = isError ? 'bg-red-500/20' : 'bg-green-500/20';
  const borderColor = isError ? 'border-red-500/50' : 'border-green-500/50';
  const iconColor = isError ? 'text-red-400' : 'text-green-400';
  const textColor = isError ? 'text-red-200' : 'text-green-200';

  return (
    <div className={`mb-6 p-4 ${bgColor} border ${borderColor} rounded-lg flex items-start gap-3 animate-in fade-in slide-in-from-top-4`}>
      <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
      <p className={`text-sm ${textColor}`}>{message}</p>
    </div>
  );
};

export default Alert;
