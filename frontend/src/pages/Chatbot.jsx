import { useState, useEffect, useRef } from 'react'
// COMMENTED OUT: Convex integration - TypeScript syntax issues
// import { useMutation, useQuery } from 'convex/react'
// import { api } from '../../convex/_generated/api'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { translateKoreanToEnglish } from '../lib/translation'
import { speakText } from '../lib/elevenlabs'
import { generateBotResponse } from '../lib/nlp'
import './Chatbot.css'

const Chatbot = () => {
  // COMMENTED OUT: Convex hooks - TypeScript syntax issues
  // const sendMessage = useMutation(api.messages.send)
  // const sendNomadcare1 = useMutation(api.nomadcare1.send)
  // const sendNomadcare2 = useMutation(api.nomadcare2.send)
  // const convexMessages = useQuery(api.messages.list)
  
  // Local state (for UI display only - no database)
  const [localMessages, setLocalMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [translating, setTranslating] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [listening, setListening] = useState(false)
  const [isFirstMessage, setIsFirstMessage] = useState(true)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  
  // Combine Convex messages with local messages for display
  // Use local messages for immediate UI, Convex for persistence
  const messages = [...localMessages]

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // COMMENTED OUT: Convex data sending - TypeScript syntax issues
  // useEffect(() => {
  //   const sendUserMessages = async () => {
  //     const userMessages = [
  //       { text: "의료 예약을 하고 싶습니다", translated: "I would like to make a medical appointment" },
  //       { text: "안녕하세요, 오늘 날씨가 어때요?", translated: "Hello, how is the weather today?" }
  //     ]
  //     for (const msg of userMessages) {
  //       try {
  //         await sendNomadcare1({ text: msg.text, translatedText: msg.translated, sender: 'user', language: 'ko' })
  //         await sendNomadcare2({ text: msg.text, translatedText: msg.translated, sender: 'user', language: 'ko' })
  //       } catch (error) { console.log('Note:', error.message) }
  //     }
  //   }
  //   const timer = setTimeout(() => sendUserMessages(), 1000)
  //   return () => clearTimeout(timer)
  // }, [sendNomadcare1, sendNomadcare2])

  const handleInputChange = (e) => {
    setInputText(e.target.value)
  }


  const handleSend = async () => {
    if (!inputText.trim()) return

    const koreanText = inputText.trim()
    setInputText('')
    setTranslating(true)

    // Translate user's Korean input to English
    let englishTranslation = ''
    try {
      englishTranslation = await translateKoreanToEnglish(koreanText)
    } catch (error) {
      console.error('Translation failed:', error)
      englishTranslation = koreanText // Fallback
    }
    setTranslating(false)

    // Add message to local state first (for immediate UI update)
    const userMessage = {
      id: Date.now(),
      text: koreanText,
      translatedText: englishTranslation,
      sender: 'user',
      timestamp: new Date()
    }
    setLocalMessages(prev => [...prev, userMessage])
    
    // COMMENTED OUT: Convex integration - TypeScript syntax issues
    // try {
    //   await sendMessage({ text: koreanText, translatedText: englishTranslation, sender: 'user', language: 'ko' })
    //   await sendNomadcare1({ text: koreanText, translatedText: englishTranslation, sender: 'user', language: 'ko', timestamp: Date.now() })
    //   await sendNomadcare2({ text: koreanText, translatedText: englishTranslation, sender: 'user', language: 'ko', timestamp: Date.now() })
    //   console.log('✅ RECORDED IN SESSION AND SENT TO ALL CONVEX TABLES')
    // } catch (error) {
    //   console.error('⚠️ Failed to send to Convex (app continues):', error)
    // }
    
    // Generate bot response using open-source NLP (always in English)
    setGenerating(true)
    let botResponseText = ''
    
    try {
      // For first message, show connection message first
      if (isFirstMessage) {
        // First response: Connection message
        const connectionMessage = {
          id: Date.now() + 1,
          text: "I understand and getting you connected to the hospital. Please wait a moment...",
          translatedText: '',
          sender: 'bot',
          timestamp: new Date()
        }
        setLocalMessages(prev => [...prev, connectionMessage])
        
        // Wait a moment, then show hospital information
        await new Promise(resolve => setTimeout(resolve, 800))
        
        botResponseText = `Available hospitals in Chiang Mai:

PUBLIC HOSPITALS:
• Maharaj Nakorn Chiang Mai Hospital - University hospital, comprehensive care
• Nakornping Hospital - General public hospital
• Suan Dok Hospital - Teaching hospital with specialists

PRIVATE HOSPITALS:
• Bangkok Hospital Chiang Mai - International standards, 24/7 emergency
• Chiang Mai Ram Hospital - Multi-specialty care
• Rajavej Chiangmai Hospital - Premium healthcare services

All hospitals have English-speaking staff. How can I help you further?`
        setIsFirstMessage(false)
      } else {
        // Use NLP for subsequent messages
        botResponseText = await generateBotResponse(englishTranslation)
      }
    } catch (error) {
      console.error('Bot response generation failed:', error)
      botResponseText = "I understand and getting you connected to the hospital. I'm here to help with your medical concerns."
    }
    setGenerating(false)
    
    // Add bot response to local state
    const botMessage = {
      id: Date.now() + 1,
      text: botResponseText,
      translatedText: '', // Bot always responds in English
      sender: 'bot',
      timestamp: new Date()
    }
    setLocalMessages(prev => [...prev, botMessage])
    
    // COMMENTED OUT: Convex integration - TypeScript syntax issues
    // try {
    //   await sendMessage({ text: botResponseText, translatedText: '', sender: 'bot', language: 'en' })
    //   await sendNomadcare1({ text: botResponseText, translatedText: '', sender: 'bot', language: 'en', timestamp: Date.now() })
    //   await sendNomadcare2({ text: botResponseText, translatedText: '', sender: 'bot', language: 'en', timestamp: Date.now() })
    // } catch (error) {
    //   console.error('Failed to save bot response to Convex:', error)
    // }
    
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleSpeak = async (text) => {
    if (!text) return
    
    setSpeaking(true)
    try {
      // Try ElevenLabs TTS first (better quality)
      await speakText(text)
      setSpeaking(false)
    } catch (error) {
      console.error('ElevenLabs TTS failed, using browser fallback:', error)
      // Fallback: Use browser's built-in speech synthesis
      try {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = text.match(/[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/) ? 'ko-KR' : 'en-US'
        window.speechSynthesis.speak(utterance)
        utterance.onend = () => setSpeaking(false)
        utterance.onerror = () => setSpeaking(false)
      } catch (fallbackError) {
        console.error('Browser TTS also failed:', fallbackError)
        setSpeaking(false)
      }
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in your browser. Please use Chrome or Edge.')
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.lang = 'ko-KR' // Korean language
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => {
      setListening(true)
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setInputText(transcript)
      setListening(false)
    }

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error)
      setListening(false)
      if (event.error === 'no-speech') {
        alert('No speech detected. Please try again.')
      }
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.start()
  }

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="header-content">
          <div className="header-title">
            <i className="bi bi-chat-heart-fill"></i>
            <h1>NomadCare Chat</h1>
          </div>
          <p className="header-subtitle">
            <i className="bi bi-translate language-indicator"></i>
            <span>한국어 → 영어 번역 (Korean → English Translation)</span>
          </p>
        </div>
      </div>
      
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="empty-state">
            <i className="bi bi-translate"></i>
            <p>Type Korean text below to see English translation</p>
            <p className="hint">한국어로 입력하면 영어로 번역됩니다</p>
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.sender === 'bot' ? 'bot-message' : 'user-message'}`}
          >
            <div className="message-content">
              {message.sender === 'user' ? (
                <>
                  <div className="text-row">
                    <p className="original-text">{message.text}</p>
                    <button
                      className="speak-button"
                      onClick={() => handleSpeak(message.text)}
                      disabled={speaking}
                      title="Speak Korean text"
                    >
                      <i className={`bi ${speaking ? 'bi-volume-up' : 'bi-volume-up-fill'}`}></i>
                    </button>
                  </div>
                  {message.translatedText && message.translatedText !== message.text && (
                    <div className="text-row">
                      <p className="translated-text">
                        <i className="bi bi-translate"></i> {message.translatedText}
                      </p>
                      <button
                        className="speak-button"
                        onClick={() => handleSpeak(message.translatedText)}
                        disabled={speaking}
                        title="Speak English translation"
                      >
                        <i className={`bi ${speaking ? 'bi-volume-up' : 'bi-volume-up-fill'}`}></i>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-row">
                  <p className="bot-text">{message.text}</p>
                  <button
                    className="speak-button"
                    onClick={() => handleSpeak(message.text)}
                    disabled={speaking}
                    title="Speak bot response"
                  >
                    <i className={`bi ${speaking ? 'bi-volume-up' : 'bi-volume-up-fill'}`}></i>
                  </button>
                </div>
              )}
              <span className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {translating && (
          <div className="message user-message">
            <div className="message-content">
              <div className="loading-message">
                <i className="bi bi-arrow-repeat spin-icon"></i>
                <span>Translating...</span>
              </div>
            </div>
          </div>
        )}
        {generating && (
          <div className="message bot-message">
            <div className="message-content">
              <div className="loading-message">
                <i className="bi bi-arrow-repeat spin-icon"></i>
                <span>Generating response...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Sample Korean texts for demo */}
      <div className="sample-texts-container">
        <p className="sample-label">Sample Korean Medical Questions (Click to use):</p>
        <div className="sample-buttons">
          <button
            className="sample-button"
            onClick={() => {
              setInputText("최근 한 달 동안 머리가 자주 아프고 어지러운 증상이 있습니다. 이 증상의 가능한 원인은 무엇일까요?")
              if (inputRef.current) {
      inputRef.current.focus()
    }
            }}
            disabled={translating}
          >
            최근 한 달 동안 머리가 자주 아프고 어지러운 증상이 있습니다
          </button>
          <button
            className="sample-button"
            onClick={() => {
              setInputText("가족 중에 당뇨병 병력이 있는데, 저도 혈당 수치가 높게 나왔습니다")
              if (inputRef.current) {
      inputRef.current.focus()
    }
            }}
            disabled={translating}
          >
            가족 중에 당뇨병 병력이 있는데, 저도 혈당 수치가 높게 나왔습니다
          </button>
          <button
            className="sample-button"
            onClick={() => {
              setInputText("감기에 걸려 기침이 2주 이상 지속되고 있습니다. 폐렴 같은 심각한 문제일 수 있나요?")
              if (inputRef.current) {
      inputRef.current.focus()
    }
            }}
            disabled={translating}
          >
            감기에 걸려 기침이 2주 이상 지속되고 있습니다
          </button>
          <button
            className="sample-button"
            onClick={() => {
              setInputText("피로가 심하고 입맛이 없어 체중이 줄었습니다. 빈혈이나 갑상선 이상 때문일까요?")
              if (inputRef.current) {
      inputRef.current.focus()
    }
            }}
            disabled={translating}
          >
            피로가 심하고 입맛이 없어 체중이 줄었습니다
          </button>
        </div>
      </div>

      <div className="input-container">
        <div className="input-wrapper">
          <i className="bi bi-chat-left-text input-icon"></i>
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="한국어로 메시지를 입력하세요... (Type in Korean)"
            value={inputText}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            disabled={translating || listening}
          />
          {translating && (
            <i className="bi bi-arrow-repeat spin-icon input-spin"></i>
          )}
          {listening && (
            <i className="bi bi-mic-fill input-spin" style={{ color: '#00acc1' }}></i>
          )}
          <button
            className="mic-button"
            onClick={handleVoiceInput}
            disabled={translating || listening}
            title="Speak in Korean"
          >
            <i className={`bi ${listening ? 'bi-mic-fill' : 'bi-mic'}`}></i>
          </button>
        </div>
        <button
          className="send-button"
          onClick={handleSend}
          disabled={!inputText.trim() || translating}
        >
          <i className="bi bi-send-fill"></i>
          <span>Send</span>
        </button>
      </div>
    </div>
  )
}

export default Chatbot

