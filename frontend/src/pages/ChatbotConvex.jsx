import { useState, useEffect, useRef } from 'react'
import { ConvexProvider } from 'convex/react'
import { convex } from '../lib/convex'
import { useConvexMessages } from '../hooks/useConvexMessages'
import './Chatbot.css'

const ChatbotContent = () => {
  const { messages, addMessage, isLoading } = useConvexMessages()
  const [inputText, setInputText] = useState('')
  const [language, setLanguage] = useState('en')
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleLanguageToggle = () => {
    setLanguage(prev => prev === 'en' ? 'ko' : 'en')
  }

  const handleInputChange = (e) => {
    setInputText(e.target.value)
  }

  const generateBotResponse = (userMessage, lang) => {
    const responses = {
      en: [
        "That's interesting! Tell me more.",
        "I understand. How can I assist you further?",
        "Thanks for sharing that. What else would you like to know?",
        "I see. Let me help you with that.",
        "Great question! Here's what I think..."
      ],
      ko: [
        "흥미롭네요! 더 자세히 말씀해 주세요.",
        "이해했습니다. 더 도와드릴까요?",
        "공유해 주셔서 감사합니다. 다른 궁금한 점이 있나요?",
        "알겠습니다. 도와드리겠습니다.",
        "좋은 질문이네요! 제 생각은 이렇습니다..."
      ]
    }
    
    const langResponses = responses[lang] || responses.en
    return langResponses[Math.floor(Math.random() * langResponses.length)]
  }

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return

    const userMessageText = inputText.trim()
    setInputText('')

    // Add user message to Convex
    await addMessage(userMessageText, 'user', language)

    // Generate and add bot response
    const botResponseText = generateBotResponse(userMessageText, language)
    
    // Simulate thinking delay
    setTimeout(async () => {
      await addMessage(botResponseText, 'bot', language)
    }, 1000)

    inputRef.current?.focus()
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // Convert Convex messages to display format
  const displayMessages = messages.map((msg) => ({
    id: msg._id,
    text: msg.text,
    sender: msg.sender,
    timestamp: new Date(msg.timestamp),
  }))

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="header-content">
          <h1>NomadCare Chat (Convex)</h1>
          <p>
            <span className="language-indicator">{language === 'en' ? '🇺🇸' : '🇰🇷'}</span>
            Ask me anything in {language === 'en' ? 'English' : 'Korean'} - Powered by Convex
          </p>
        </div>
      </div>
      
      <div className="messages-container">
        {displayMessages.length === 0 && (
          <div className="message bot-message">
            <div className="message-content">
              <p>Hello! I'm NomadCare assistant. How can I help you today?</p>
            </div>
          </div>
        )}
        {displayMessages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
          >
            <div className="message-content">
              <p>{message.text}</p>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <button
          className="language-toggle"
          onClick={handleLanguageToggle}
          title={`Switch to ${language === 'en' ? 'Korean' : 'English'}`}
        >
          {language === 'en' ? 'EN' : 'KR'}
        </button>
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder={language === 'en' ? 'Type your message...' : '메시지를 입력하세요...'}
          value={inputText}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          disabled={isLoading}
        />
        <button
          className="send-button"
          onClick={handleSend}
          disabled={!inputText.trim() || isLoading}
        >
          Send
        </button>
      </div>
    </div>
  )
}

const ChatbotConvex = () => {
  return (
    <ConvexProvider client={convex}>
      <ChatbotContent />
    </ConvexProvider>
  )
}

export default ChatbotConvex


