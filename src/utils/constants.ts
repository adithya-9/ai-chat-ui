import { FormSection } from '../types';

export const FORM_SECTIONS: FormSection[] = [
  {
    title: 'Personal Information',
    fields: [
      { label: 'Full Name', name: 'candidateName', placeholder: 'John Doe' },
      { label: 'Email', name: 'candidateEmail', placeholder: 'john@example.com' },
      { label: 'Phone Number', name: 'candidatePhoneNumber', placeholder: '+1-555-1234' },
      { label: 'Location', name: 'currentLocation', placeholder: 'San Francisco, CA' },
    ],
  },
  {
    title: 'Professional Links',
    fields: [
      { label: 'LinkedIn URL', name: 'linkedInUrl', placeholder: 'linkedin.com/in/johndoe' },
      { label: 'GitHub URL', name: 'githubUrl', placeholder: 'github.com/johndoe' },
      { label: 'Portfolio URL', name: 'portfolioUrl', placeholder: 'johndoe.dev' },
    ],
  },
  {
    title: 'Job Information',
    fields: [
      { label: 'Job Title', name: 'jobTitle', placeholder: 'Senior Java Developer' },
      { label: 'Company Name', name: 'companyName', placeholder: 'Google' },
      { label: 'Hiring Manager', name: 'hiringManagerName', placeholder: 'Jane Smith' },
      { label: 'Company Address', name: 'companyAddress', placeholder: '1600 Amphitheatre Parkway' },
    ],
  },
  {
    title: 'Experience & Skills',
    fields: [
      { label: 'Total Experience (years)', name: 'totalExperience', placeholder: '5' },
      { label: 'Current Company', name: 'currentCompany', placeholder: 'TechCorp' },
      { label: 'Current Role', name: 'currentRole', placeholder: 'Java Developer' },
      { label: 'Primary Skills', name: 'primarySkills', placeholder: 'Java, Spring Boot, Microservices' },
      { label: 'Secondary Skills', name: 'secondarySkills', placeholder: 'AWS, Kubernetes' },
      { label: 'Frameworks', name: 'frameworks', placeholder: 'Spring Framework, Spring Boot' },
      { label: 'Databases', name: 'databases', placeholder: 'PostgreSQL, MongoDB' },
    ],
  },
  {
    title: 'Projects & Education',
    fields: [
      { label: 'Project Name', name: 'projectName', placeholder: 'Real-time Data Pipeline' },
      { label: 'Project Technologies', name: 'projectTechnologies', placeholder: 'Kafka, Spark, Java' },
      { label: 'Project Achievement', name: 'projectAchievement', placeholder: '50% reduction in processing time' },
      { label: 'Degree', name: 'degree', placeholder: 'B.S. in Computer Science' },
      { label: 'College Name', name: 'collegeName', placeholder: 'MIT' },
      { label: 'Graduation Year', name: 'graduationYear', placeholder: '2018' },
    ],
  },
  {
    title: 'Additional Information',
    fields: [
      { label: 'Resume Summary', name: 'resumeSummary', placeholder: 'Brief professional summary', type: 'textarea' },
      { label: 'Job Description', name: 'jobDescription', placeholder: 'Key details from job posting', type: 'textarea' },
    ],
  },
];

export const INITIAL_FORM_DATA = {
  candidateName: '',
  candidateEmail: '',
  candidatePhoneNumber: '',
  currentLocation: '',
  linkedInUrl: '',
  githubUrl: '',
  portfolioUrl: '',
  jobTitle: '',
  companyName: '',
  hiringManagerName: '',
  companyAddress: '',
  employmentType: '',
  totalExperience: '',
  currentCompany: '',
  currentRole: '',
  primarySkills: '',
  secondarySkills: '',
  frameworks: '',
  databases: '',
  cloudTechnologies: '',
  tools: '',
  projectName: '',
  projectDescription: '',
  projectTechnologies: '',
  projectAchievement: '',
  achievements: '',
  certifications: '',
  degree: '',
  collegeName: '',
  graduationYear: '',
  resumeSummary: '',
  jobDescription: '',
};
