# Resume Maker AI 🚀

A React + Vite resume builder powered by Google Gemini AI.

## Features

- **Live preview** — resume updates as you type
- **AI enhance summary** — rewrites your summary to be ATS-friendly
- **AI write experience** — generates bullet points with impact metrics
- **AI suggest skills** — recommends skills based on your job title
- **Generate full resume** — fills everything in one click
- **Download PDF** — print-ready PDF export

## Project Structure

```
src/
├── components/
│   ├── ApiKeyBar.jsx       # Gemini API key input
│   ├── AiButton.jsx        # Reusable AI action button
│   ├── BasicsForm.jsx      # Personal info + summary tab
│   ├── ExperienceForm.jsx  # Work experience tab
│   ├── EducationForm.jsx   # Education tab
│   ├── SkillsForm.jsx      # Skills tab
│   ├── Sidebar.jsx         # Left panel with all forms
│   ├── PreviewPane.jsx     # Right panel with live preview
│   ├── ResumePreview.jsx   # The actual resume document
│   └── Toast.jsx           # Notification system
├── hooks/
│   ├── useGemini.js        # Gemini API calls hook
│   └── useResumeStore.js   # Central resume state hook
├── App.jsx
├── App.module.css
├── main.jsx
└── index.css
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

### 3. Get a Gemini API key
- Go to [https://aistudio.google.com](https://aistudio.google.com)
- Sign in with your Google account
- Click **Get API key** → **Create API key**
- Copy the key

### 4. Add your API key
- Open the app in your browser
- Paste your Gemini API key in the top bar and click **Save**
- The key is stored in `localStorage` — never sent anywhere else

### 5. Build for production
```bash
npm run build
```

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| CSS Modules | Scoped component styles |
| Gemini 2.0 Flash | AI text generation |
| Google Fonts | DM Serif Display + DM Sans |

## React Concepts Used

- `useState` — form state, tab state, loading states
- `useCallback` — memoized update functions
- `useRef` — accessing the resume DOM for printing
- `forwardRef` — passing ref to ResumePreview
- `useEffect` — loading saved API key on mount
- Custom hooks — `useGemini`, `useResumeStore`
- CSS Modules — scoped styles per component
