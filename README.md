# CoverAI Pro - AI-Powered Cover Letter Generator

A modern web application that generates personalized cover letters using AI, powered by React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **AI-Powered Generation**: Generates customized cover letters using advanced AI
- **Interactive Chat Assistant**: Get career advice and cover letter tips in real-time
- **User-Friendly Interface**: Clean, intuitive design with dark theme
- **Download & Copy**: Easily copy to clipboard or download as text file
- **Responsive Design**: Beautiful animations and smooth user experience
- **Real-time Processing**: Fast API integration for quick generation

## 📸 Screenshots

The application features:
- **Form Panel**: Organized sections for personal info, experience, education, and more
- **Preview Panel**: Real-time preview of generated cover letters
- **Chat Assistant**: AI-powered sidebar for career guidance

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Language**: TypeScript 5.5.4
- **Styling**: Tailwind CSS 3.4.4
- **Build Tool**: Vite 5.4.1
- **Icons**: Lucide React
- **API Client**: Fetch API

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ai-chat-ui.git
cd ai-chat-ui
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📦 Build

To build for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── CoverLetterGenerator.tsx
│   ├── ChatBot.tsx
│   ├── FormSection.tsx
│   ├── FormField.tsx
│   └── Alert.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions and constants
│   ├── api.ts         # API integration
│   ├── constants.ts   # Form configuration
│   ├── scrollbar.css  # Custom styles
│   └── index.ts
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## 🔌 API Integration

The application connects to the AI Chat Backend API:

**Base URL**: `https://ai-chat-backend-production-ef56.up.railway.app`

### Endpoints

1. **Generate Cover Letter**
   - `POST /ai/v2/cover-letter`
   - Request: FormData object
   - Response: Generated cover letter text

2. **Ask Assistant**
   - `POST /ai/v2/ask`
   - Request: Question text
   - Response: AI response text

## 🎨 Customization

### Updating API URL

Edit `src/utils/api.ts`:

```typescript
const API_BASE_URL = 'your-api-url-here';
```

### Adding Form Fields

Edit `src/utils/constants.ts` to modify the form structure.

## 📝 Component Documentation

### CoverLetterGenerator
Main component that manages the application state and layout.

### ChatBot
AI assistant sidebar component with message history and smooth animations.

### FormSection
Reusable component for rendering form sections with multiple fields.

### FormField
Individual form input component supporting both text and textarea fields.

### Alert
Notification component for success and error messages.

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Click Deploy

### Deploy to Other Platforms

The build output is in the `dist` directory and can be deployed to any static hosting service.

## 📄 Environment Variables

Create a `.env.local` file based on `.env.example`:

```
VITE_API_BASE_URL=https://your-api-url.com
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### API Connection Issues
- Verify the API URL in `src/utils/api.ts`
- Check if the backend server is running
- Ensure CORS is properly configured

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm run build --reset-cache`

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

## 🔄 Version History

### v1.0.0
- Initial release
- Cover letter generation
- AI chat assistant
- Dark theme UI

---

Made with ❤️ by the CoverAI Team
