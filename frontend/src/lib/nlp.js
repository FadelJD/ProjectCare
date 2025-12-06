// Open-source NLP using Hugging Face Inference API (Free)
// Uses GPT-2 or similar open-source models

const HF_API_URL = 'https://api-inference.huggingface.co/models/gpt2';

/**
 * Generate a response using open-source GPT-2 model
 * Always returns in English
 * @param {string} userMessage - User's message (already translated to English)
 * @returns {Promise<string>} - Bot response in English
 */
export async function generateBotResponse(userMessage) {
  try {
    // Use Hugging Face Inference API (free, no auth needed for public models)
    // Add timeout to prevent hanging
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
    
    const response = await fetch(HF_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: `User: ${userMessage}\nAssistant:`,
        parameters: {
          max_new_tokens: 50,
          return_full_text: false,
          temperature: 0.7,
        },
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      // If API is loading model, use fallback
      if (response.status === 503) {
        console.log('Hugging Face model is loading, using fallback');
        return getFallbackResponse(userMessage);
      }
      throw new Error(`Hugging Face API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Extract generated text
    let botResponse = '';
    if (Array.isArray(data) && data[0] && data[0].generated_text) {
      botResponse = data[0].generated_text.trim();
      // Clean up the response (remove the prompt part if present)
      botResponse = botResponse.replace(/^Assistant:\s*/i, '').trim();
    } else if (data && data.generated_text) {
      botResponse = data.generated_text.trim();
      botResponse = botResponse.replace(/^Assistant:\s*/i, '').trim();
    }

    // Fallback if no response generated
    if (!botResponse || botResponse.length < 3) {
      return getFallbackResponse(userMessage);
    }

    return botResponse;
  } catch (error) {
    // Handle abort/timeout gracefully
    if (error.name === 'AbortError') {
      console.log('NLP request timed out, using fallback');
    } else {
      console.error('NLP generation error:', error);
    }
    // Always return fallback - never crash
    return getFallbackResponse(userMessage);
  }
}

/**
 * Fallback response generator (simple rule-based)
 * Always returns in English
 */
function getFallbackResponse(userMessage) {
  const lowerMessage = userMessage.toLowerCase();
  
  // Medical-specific responses with hospital/doctor connection message
  if (lowerMessage.includes('appointment') || lowerMessage.includes('예약')) {
    return "I understand and getting you connected to the doctor. We can help you schedule a medical appointment. What date and time would work for you?";
  }
  if (lowerMessage.includes('symptom') || lowerMessage.includes('pain') || lowerMessage.includes('아픔') || 
      lowerMessage.includes('headache') || lowerMessage.includes('머리') || lowerMessage.includes('어지러')) {
    return "I understand and getting you connected to the doctor. Please describe your symptoms in more detail so we can assist you better.";
  }
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('안녕')) {
    return "I understand and getting you connected to the hospital. How can I assist you with your healthcare needs today?";
  }
  if (lowerMessage.includes('diabetes') || lowerMessage.includes('당뇨') || lowerMessage.includes('blood sugar') || lowerMessage.includes('혈당')) {
    return "I understand and getting you connected to the doctor. Diabetes management is important. Let me help you with information about blood sugar monitoring and treatment options.";
  }
  if (lowerMessage.includes('cough') || lowerMessage.includes('기침') || lowerMessage.includes('cold') || lowerMessage.includes('감기')) {
    return "I understand and getting you connected to the doctor. Persistent cough needs attention. I'll help you understand when to seek medical care.";
  }
  if (lowerMessage.includes('fatigue') || lowerMessage.includes('tired') || lowerMessage.includes('피로') || lowerMessage.includes('체중')) {
    return "I understand and getting you connected to the doctor. Fatigue and weight changes can have various causes. Let's explore your symptoms together.";
  }
  if (lowerMessage.includes('weather') || lowerMessage.includes('날씨')) {
    return "I understand and getting you connected to the hospital. I'm here to help with medical and healthcare questions. Is there something health-related I can assist with?";
  }
  
  // Default medical response - always start with connection message
  return "I understand and getting you connected to the hospital. I'm here to help with your medical concerns. Please tell me more about your symptoms or questions.";
}

