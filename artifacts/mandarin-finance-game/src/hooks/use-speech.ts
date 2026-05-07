import { useState, useEffect, useCallback, useRef } from "react";

export function useSpeech() {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceReady, setVoiceReady] = useState(false);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setIsSupported(true);

    function pickVoice() {
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find(v => v.lang === "zh-CN") ||
        voices.find(v => v.lang.startsWith("zh")) ||
        voices.find(v => v.lang === "cmn-CN") ||
        null;
      voiceRef.current = zhVoice;
      setVoiceReady(true);
    }

    pickVoice();
    window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", pickVoice);
  }, []);

  const speak = useCallback((text: string) => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "zh-CN";
    utt.rate = 0.85;
    utt.pitch = 1;
    if (voiceRef.current) utt.voice = voiceRef.current;
    utt.onstart = () => setIsSpeaking(true);
    utt.onend = () => setIsSpeaking(false);
    utt.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utt);
  }, [isSupported]);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return { isSupported, isSpeaking, voiceReady, speak, stop };
}
