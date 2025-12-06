# NomadCare - Tech Stack Documentation

## Project Overview
NomadCare is a bilingual (Korean-English) healthcare chatbot application with translation capabilities and AI-powered responses.

---

## Frontend Stack

### Core Framework
- **React** `^18.2.0` - JavaScript library for building user interfaces
- **Vite** `^5.0.8` - Fast build tool and development server

### Routing & Navigation
- **React Router DOM** `^6.20.0` - Client-side routing

### Styling & UI
- **CSS3** - Custom styling with modern gradients and effects
- **Bootstrap Icons** `^1.13.1` - Icon library for medical/UI icons
- **Tailwind CSS** `^3.4.1` - Utility-first CSS framework (installed)
- **Autoprefixer** `^10.4.17` - PostCSS plugin for vendor prefixes
- **PostCSS** `^8.4.35` - CSS transformation tool

### HTTP & API Communication
- **Axios** `^1.6.2` - Promise-based HTTP client for API requests

### State Management
- **React Hooks** - useState, useEffect, useRef for local state management

### Development Tools
- **@vitejs/plugin-react** `^4.2.1` - Vite plugin for React
- **@types/react** `^18.2.43` - TypeScript definitions for React
- **@types/react-dom** `^18.2.17` - TypeScript definitions for React DOM
- **@types/node** `^24.10.1` - TypeScript definitions for Node.js
- **TypeScript** `^5.9.3` - JavaScript with syntax for types

---

## Backend Stack

### Core Framework
- **Django** `4.2.7` - Python web framework
- **Django REST Framework** `3.14.0` - Toolkit for building Web APIs

### Database
- **SQLite3** - Lightweight file-based database (local development)
- **Django ORM** - Object-relational mapping for database operations

### CORS & Security
- **django-cors-headers** `4.3.1` - Handle Cross-Origin Resource Sharing

### Image Processing
- **Pillow** `10.1.0` - Python Imaging Library

### Phone Number Handling
- **django-phonenumber-field** `7.2.0` - Django field for phone numbers
- **phonenumbers** `8.13.26` - Library for parsing phone numbers

### Environment Management
- **python-dotenv** `1.0.0` - Read environment variables from .env files

---

## AI & Translation Services

### Translation
- **LibreTranslate API** - Open-source translation service
  - API: `https://libretranslate.com/translate`
  - Language pair: Korean (ko) → English (en)

### Natural Language Processing
- **Hugging Face Inference API** - Open-source NLP models
  - Model: GPT-2
  - API: `https://api-inference.huggingface.co/models/gpt2`
  - Used for generating English bot responses

### Speech Synthesis
- **Web Speech API** - Browser-based text-to-speech
  - Languages: Korean (ko-KR) and English (en-US)

---

## Database Services (Currently Commented Out)

### Convex
- **Convex** `^1.11.0` - Backend-as-a-Service (TypeScript syntax compatibility issues)
- **Status**: Commented out due to TypeScript/JavaScript interop issues
- **Tables**: messages, nomadcare1, nomadcare2, patients, chatSessions
- **Deployment**: spotted-lobster-41.convex.cloud

---

## Third-Party Services (Currently Commented Out)

### ElevenLabs
- **Status**: Integration code commented out
- **Purpose**: Advanced text-to-speech service
- **Model**: eleven_multilingual_v2

---

## Development Environment

### Node.js & Package Management
- **npm** - Package manager for JavaScript
- **Node.js** - JavaScript runtime (v20+ recommended for Convex)

### Python Environment
- **Python 3.x** - Python runtime
- **pip** - Package manager for Python
- **Virtual Environment** - Isolated Python environment

### Build & Development Tools
- **Vite Dev Server** - Port 5173
- **Django Development Server** - Port 8000

---

## Architecture

### Frontend-Backend Communication
- **REST API** - Django REST Framework endpoints
- **Proxy Configuration** - Vite proxy for `/api` requests to Django backend

### Application Structure
```
ProjectCare/
├── backend/              # Django backend
│   ├── projectcare/      # Main Django project
│   ├── customer/         # Customer app
│   ├── api/             # API endpoints
│   ├── requirements.txt  # Python dependencies
│   └── db.sqlite3       # SQLite database
│
└── frontend/            # React frontend
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── lib/         # Utility libraries
    │   └── App.jsx      # Root component
    ├── convex/          # Convex backend (commented out)
    ├── package.json     # Node dependencies
    └── vite.config.js   # Vite configuration
```

---

## Current State & Notes

### Active Features
✅ Korean-to-English translation via LibreTranslate
✅ AI bot responses via Hugging Face GPT-2
✅ Browser-based speech synthesis
✅ Responsive UI with medical theme
✅ Three-page navigation (Home, About, Chatbot)
✅ Local message state management

### Disabled/Commented Out
❌ Convex database integration (TypeScript syntax issues)
❌ ElevenLabs text-to-speech (replaced with browser TTS)
❌ Message persistence (using local state only)

### Technology Decisions
- **Pure JavaScript**: All Convex/TypeScript code commented out to avoid syntax issues
- **Local State**: Using React state instead of database for message storage
- **Open-Source APIs**: LibreTranslate and Hugging Face for cost-free services
- **Browser APIs**: Web Speech API for TTS instead of paid services

---

## Future Considerations
- Resolve Convex TypeScript integration issues
- Re-enable database message persistence
- Consider alternative backend-as-a-service options
- Implement user authentication
- Add message history persistence with alternative database

