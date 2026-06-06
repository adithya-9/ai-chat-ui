export interface FormData {
  candidateName: string;
  candidateEmail: string;
  candidatePhoneNumber: string;
  currentLocation: string;
  linkedInUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  jobTitle: string;
  companyName: string;
  hiringManagerName: string;
  companyAddress: string;
  employmentType: string;
  totalExperience: string;
  currentCompany: string;
  currentRole: string;
  primarySkills: string;
  secondarySkills: string;
  frameworks: string;
  databases: string;
  cloudTechnologies: string;
  tools: string;
  projectName: string;
  projectDescription: string;
  projectTechnologies: string;
  projectAchievement: string;
  achievements: string;
  certifications: string;
  degree: string;
  collegeName: string;
  graduationYear: string;
  resumeSummary: string;
  jobDescription: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export interface FormField {
  label: string;
  name: keyof FormData;
  placeholder: string;
  type?: 'text' | 'textarea';
}

export interface FormSection {
  title: string;
  fields: FormField[];
}
