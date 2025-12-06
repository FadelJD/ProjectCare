// ElevenLabs Text-to-Speech Integration
const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY || "sk_27435ccaf82ef37e47cfa91a2d0f276584d2ec41b7bc32f1";
const VOICE_ID = "JBFqnCBsd6RMkjVDRZzb";
const MODEL_ID = "eleven_multilingual_v2";

/**
 * Convert text to speech using ElevenLabs API
 * @param {string} text - Text to convert to speech
 * @param {string} voiceId - Voice ID (optional, defaults to configured voice)
 * @returns {Promise<Blob>} - Audio blob
 */
export async function textToSpeech(text, voiceId = VOICE_ID) {
  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': ELEVENLABS_API_KEY,
        },
        body: JSON.stringify({
          text: text,
          model_id: MODEL_ID,
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.5,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.statusText}`);
    }

    const audioBlob = await response.blob();
    return audioBlob;
  } catch (error) {
    console.error('Text-to-speech error:', error);
    throw error;
  }
}

/**
 * Play audio from blob
 * @param {Blob} audioBlob - Audio blob to play
 */
export function playAudio(audioBlob) {
  const audioUrl = URL.createObjectURL(audioBlob);
  const audio = new Audio(audioUrl);
  
  return new Promise((resolve, reject) => {
    audio.onended = () => {
      URL.revokeObjectURL(audioUrl);
      resolve();
    };
    audio.onerror = (error) => {
      URL.revokeObjectURL(audioUrl);
      reject(error);
    };
    audio.play().catch(reject);
  });
}

/**
 * Convert text to speech and play it
 * @param {string} text - Text to speak
 */
export async function speakText(text) {
  try {
    const audioBlob = await textToSpeech(text);
    await playAudio(audioBlob);
  } catch (error) {
    console.error('Failed to speak text:', error);
    throw error;
  }
}

