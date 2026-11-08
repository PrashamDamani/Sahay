/* =========================================================
   Sahay — Voice-assisted filling (roadmap 4.5, Phase 2 brought forward)
   Uses the real, built-in Web Speech API — no external service:
   - speechSynthesis for read-aloud of field labels/instructions
   - SpeechRecognition (webkit-prefixed in Chrome) for voice input
   Both degrade gracefully with a clear message when unsupported.
   ========================================================= */
(function (global) {
  const SR = global.SpeechRecognition || global.webkitSpeechRecognition;

  function supported() { return !!SR; }
  function synthSupported() { return typeof speechSynthesis !== 'undefined'; }

  function speak(text, lang) {
    if (!synthSupported() || typeof SpeechSynthesisUtterance === 'undefined') return false;
    try {
      const utterance = new SpeechSynthesisUtterance(String(text || ''));
      utterance.lang = langTag(lang);
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
      return true;
    } catch (error) { return false; }
  }

  function langTag(code) {
    const map = { en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN', bn: 'bn-IN', mr: 'mr-IN', gu: 'gu-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', ur: 'ur-IN' };
    return map[code] || 'en-IN';
  }

  function listenOnce(lang, onResult, onEnd, onError) {
    if (!supported()) { if (onError) onError('unsupported'); return null; }
    const rec = new SR();
    rec.lang = langTag(lang);
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      onResult && onResult(text);
    };
    rec.onerror = (e) => onError && onError(e.error);
    rec.onend = () => onEnd && onEnd();
    try { rec.start(); return rec; }
    catch (error) { if (onError) onError('start-failed'); return null; }
  }

  global.SahayVoice = { supported, synthSupported, speak, listenOnce };
})(window);
