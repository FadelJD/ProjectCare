import axios from 'axios';

// LibreTranslate API - Free, no credentials needed
// Alternative: Can use Argos Translate if preferred
const TRANSLATE_API = 'https://libretranslate.com/translate';

/**
 * Translate Korean text to English
 * @param {string} koreanText - Text in Korean
 * @returns {Promise<string>} - Translated English text
 */
export async function translateKoreanToEnglish(koreanText) {
  try {
    // Check if text contains Korean characters
    const hasKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(koreanText);
    
    if (!hasKorean) {
      return koreanText; // Already in English or other language
    }

    const response = await axios.post(TRANSLATE_API, {
      q: koreanText,
      source: 'ko',
      target: 'en',
      format: 'text'
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000 // 10 second timeout
    });

    return response.data.translatedText || koreanText;
  } catch (error) {
    console.error('Translation error:', error);
    // Fallback: return original text if translation fails
    return koreanText;
  }
}

/**
 * Auto-detect if text is Korean and translate to English
 */
export async function autoTranslateToEnglish(text) {
  const hasKorean = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(text);
  if (hasKorean) {
    return await translateKoreanToEnglish(text);
  }
  return text;
}

