# NomadCare Chatbot Implementation Plan

## Overview
Transform the Sample Data page into a ChatGPT-like chatbot interface with Korean/English language toggle, update branding to "NomadCare", and clean up Django settings.

## Goals
1. Create a functional ChatGPT-like chatbot interface in React
2. Add Korean/English language toggle (replacing microphone concept)
3. Update branding from "ProjectCare" to "NomadCare"
4. Keep Django minimal as a toy backend
5. Add frontend UI design only for the chatbot page
6. Leave other pages (Home, About) unchanged

## Implementation Tasks

### 1. Clean Up Django Settings
**File**: `backend/projectcare/settings.py`
- Remove ElevenLabs code (lines 146-160) that was incorrectly placed in settings
- Keep Django minimal - just maintain existing API endpoints
- No changes to database or models needed

### 2. Update Branding to NomadCare
**File**: `frontend/src/components/Layout.jsx`
- Change logo text from "ProjectCare" to "NomadCare" (line 11)
- Update navigation link text from "Sample Data" to "Chatbot" (line 34)
- Update route path if needed

### 3. Create Chatbot Page Component
**File**: `frontend/src/pages/Chatbot.jsx` (NEW)
- Create ChatGPT-like interface structure:
  - Chat message container (scrollable message history area)
  - Input field at bottom for user messages
  - Language toggle button (Korean/English) - replaces microphone concept
  - Send button
  - Message bubbles (user messages on right, bot responses on left)
  - Loading state indicator for bot responses
- Use React hooks:
  - `useState` for messages array, input text, language selection, loading state
  - `useEffect` for auto-scrolling to latest message
  - `useRef` for input field and message container references
- Functional implementation (basic layout, no heavy styling)
- Mock bot responses for now (can connect to Django API later)

### 4. Create Chatbot Page Styles
**File**: `frontend/src/pages/Chatbot.css` (NEW)
- Add ChatGPT-inspired styling:
  - Full-height chat container (viewport height)
  - Message bubbles with different colors for user/bot
  - Input area fixed at bottom of screen
  - Language toggle button styling (prominent, easy to click)
  - Smooth scrolling for messages
  - Clean, minimal but functional design
  - Responsive layout

### 5. Update Routing
**File**: `frontend/src/App.jsx`
- Import Chatbot component instead of SampleData
- Update route path (keep `/sample` or change to `/chatbot`)
- Update route element to render Chatbot component

### 6. Keep SampleData as Backup (Optional)
**File**: `frontend/src/pages/SampleData.jsx`
- Leave file unchanged for now
- Can be removed later if not needed

## Technical Details

### Chatbot Component Structure
```javascript
State Management:
- messages: Array of message objects
- inputText: string (current input value)
- language: 'en' | 'ko' (selected language)
- loading: boolean (bot response loading state)

Message Object Structure:
{
  id: number (unique identifier),
  text: string (message content),
  sender: 'user' | 'bot',
  timestamp: Date
}

Functions:
- handleSend(): Send user message, add to messages, trigger bot response
- handleLanguageToggle(): Switch between 'en' and 'ko'
- handleInputChange(): Update inputText state
- generateBotResponse(): Mock function to generate bot replies
```

### Language Toggle Implementation
- Toggle button displays current language (EN/KR or English/한국어)
- Clicking toggles between 'en' and 'ko'
- Language state affects bot responses (can be used for translation later)
- Visual indicator of selected language

### Mock Bot Responses
- Simple echo responses or predefined messages
- Can be enhanced later with Django API integration
- For now, functional UI is the priority

### UI Layout Structure
```
┌─────────────────────────────────┐
│        NomadCare Navbar         │
├─────────────────────────────────┤
│                                 │
│      Chat Message Area          │
│   (Scrollable, full height)     │
│                                 │
│  [Bot Message]                  │
│           [User Message]        │
│  [Bot Message]                  │
│                                 │
├─────────────────────────────────┤
│  [EN/KR Toggle]  [Input Field]  │
│                    [Send Button] │
└─────────────────────────────────┘
```

## Files to Create
1. `frontend/src/pages/Chatbot.jsx` - Main chatbot component
2. `frontend/src/pages/Chatbot.css` - Chatbot page styles

## Files to Modify
1. `backend/projectcare/settings.py` - Remove ElevenLabs code (lines 146-160)
2. `frontend/src/components/Layout.jsx` - Update branding to NomadCare
3. `frontend/src/App.jsx` - Update routing to use Chatbot component

## Files to Leave Unchanged
- `frontend/src/pages/Home.jsx` - Keep as is
- `frontend/src/pages/About.jsx` - Keep as is
- `frontend/src/pages/Page.css` - Keep for other pages
- `frontend/src/pages/SampleData.jsx` - Keep as backup
- All other existing files

## Implementation Order
1. Clean up Django settings (remove ElevenLabs code)
2. Update branding in Layout component
3. Create Chatbot.jsx component with basic structure
4. Create Chatbot.css with styling
5. Update App.jsx routing
6. Test functionality

## Testing Checklist
- [ ] Chatbot page loads correctly
- [ ] Language toggle switches between EN/KR
- [ ] User can type and send messages
- [ ] Messages appear in chat area
- [ ] Bot responses appear (mock)
- [ ] Input field clears after sending
- [ ] Chat area scrolls to latest message
- [ ] Loading state shows when bot is "thinking"
- [ ] NomadCare branding appears in navbar
- [ ] Navigation works correctly

## Future Enhancements (Not in Scope)
- Connect to Django API for real bot responses
- Add ElevenLabs integration for voice synthesis
- Add speech-to-text for microphone input
- Save chat history to database
- User authentication
- Multiple chat sessions

## Notes
- Django remains minimal - just a toy backend for now
- Focus is on functional React UI, not backend integration
- Design should be clean and minimal but functional
- Language toggle is the main feature replacing microphone concept

