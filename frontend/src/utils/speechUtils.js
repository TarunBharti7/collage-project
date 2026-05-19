// src/utils/speechUtils.js

/**
 * Load voices and return them
 */
const loadVoices = () => {
  return new Promise((resolve) => {
    let voices = window.speechSynthesis.getVoices();
    
    if (voices.length > 0) {
      resolve(voices);
      return;
    }

    window.speechSynthesis.onvoiceschanged = () => {
      voices = window.speechSynthesis.getVoices();
      resolve(voices);
    };
  });
};

/**
 * Find the best female voice
 * Priority: Indian Female > Female English > Any Female > Default
 */
export const findFemaleVoice = async () => {
  try {
    const voices = await loadVoices();
    
    if (!voices || voices.length === 0) {
      console.warn('No voices available');
      return null;
    }

    console.log('Available voices:', voices.map(v => `${v.name} (${v.lang})`));

    // Priority order for female voices
    const femaleVoicePatterns = [
      // Indian female voices
      (v) => v.name.includes('Google') && v.name.includes('हिन्दी'),
      (v) => v.name.includes('Google') && v.name.includes('India') && v.name.includes('Female'),
      (v) => v.name.includes('Hindi') && v.name.includes('Female'),
      (v) => v.name.includes('Indian') && v.name.includes('Female'),
      
      // Google female voices
      (v) => v.name.includes('Google UK English Female'),
      (v) => v.name.includes('Google US English Female'),
      (v) => v.name.includes('Google') && v.lang.startsWith('en') && v.name.includes('Female'),
      
      // Microsoft female voices
      (v) => v.name.includes('Microsoft Zira'),
      (v) => v.name.includes('Microsoft') && v.name.includes('Female'),
      
      // Apple female voices
      (v) => v.name.includes('Samantha'),
      (v) => v.name.includes('Karen'),
      (v) => v.name.includes('Moira'),
      
      // Any female English voice
      (v) => v.lang.startsWith('en') && v.name.toLowerCase().includes('female'),
      
      // Any female voice
      (v) => v.name.toLowerCase().includes('female'),
      
      // Indian voice (even if not female)
      (v) => v.lang.includes('IN') || v.name.includes('India') || v.name.includes('Hindi'),
      
      // Any English voice
      (v) => v.lang.startsWith('en'),
    ];

    for (const pattern of femaleVoicePatterns) {
      const voice = voices.find(pattern);
      if (voice) {
        console.log('✅ Selected voice:', voice.name, voice.lang);
        return voice;
      }
    }

    // Fallback to first voice
    console.log('⚠️ Using default voice:', voices[0].name);
    return voices[0];
  } catch (error) {
    console.error('Error finding voice:', error);
    return null;
  }
};

let cachedFemaleVoice = null;

/**
 * Initialize and cache female voice
 */
export const initFemaleVoice = async () => {
  if (!cachedFemaleVoice) {
    cachedFemaleVoice = await findFemaleVoice();
  }
  return cachedFemaleVoice;
};

/**
 * Speak text with female voice
 */
export const speakWithFemaleVoice = async (text, lang = 'en-IN') => {
  if (!window.speechSynthesis) {
    console.warn('Speech synthesis not supported');
    return false;
  }

  if (!text) return false;

  try {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;  // Slightly slower for natural speech
    utterance.pitch = 1.2;  // Slightly higher for female voice
    utterance.volume = 1;

    // Get female voice
    const voice = await initFemaleVoice();
    if (voice) {
      utterance.voice = voice;
    }

    // Event handlers
    utterance.onstart = () => console.log('🔊 Speaking:', text.substring(0, 50));
    utterance.onend = () => console.log('✅ Speaking complete');
    utterance.onerror = (e) => console.error('Speech error:', e.error);

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (error) {
    console.error('Speech failed:', error);
    return false;
  }
};

/**
 * Simple speak (synchronous, for quick responses)
 */
export const speakTextSimple = (text, lang = 'en-IN') => {
  if (!window.speechSynthesis) return false;
  
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    utterance.volume = 1;
    
    // Try to use cached voice
    if (cachedFemaleVoice) {
      utterance.voice = cachedFemaleVoice;
    }
    
    window.speechSynthesis.speak(utterance);
    return true;
  } catch (error) {
    console.error('Simple speak error:', error);
    return false;
  }
};

export const stopSpeaking = () => {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
};

export const isSpeaking = () => {
  return window.speechSynthesis?.speaking || false;
};