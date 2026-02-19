import { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, Square, Loader2 } from 'lucide-react';

interface ListenButtonProps {
  content: string;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/^#{1,6}\s+/gm, '')        // headings
    .replace(/\*\*(.+?)\*\*/g, '$1')     // bold
    .replace(/\*(.+?)\*/g, '$1')         // italic
    .replace(/`{1,3}[^`]*`{1,3}/g, '')   // inline/block code
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // links
    .replace(/^[-*+]\s+/gm, '')          // unordered lists
    .replace(/^\d+\.\s+/gm, '')          // ordered lists
    .replace(/^>\s+/gm, '')              // blockquotes
    .replace(/---/g, '')                 // horizontal rules
    .replace(/\n{3,}/g, '\n\n')          // excess newlines
    .trim();
}

export function ListenButton({ content }: ListenButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const estimatedDurationRef = useRef<number>(0);

  const cleanText = stripMarkdown(content);

  const stopSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setIsLoading(false);
    setProgress(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const startSpeech = useCallback(() => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    window.speechSynthesis.cancel();

    setIsLoading(true);

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1;
    utterance.pitch = 1;

    // Try to pick a good English voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith('en') && v.name.includes('Google')
    ) || voices.find(
      (v) => v.lang.startsWith('en') && !v.localService
    ) || voices.find(
      (v) => v.lang.startsWith('en')
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    // Estimate duration: ~150 words per minute
    const wordCount = cleanText.split(/\s+/).length;
    estimatedDurationRef.current = (wordCount / 150) * 60 * 1000;

    utterance.onstart = () => {
      setIsLoading(false);
      setIsPlaying(true);
      setIsPaused(false);
      startTimeRef.current = Date.now();

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const pct = Math.min((elapsed / estimatedDurationRef.current) * 100, 98);
        setProgress(pct);
      }, 250);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(100);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setTimeout(() => setProgress(0), 800);
    };

    utterance.onerror = () => {
      stopSpeech();
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [cleanText, stopSpeech]);

  const togglePause = useCallback(() => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isPaused]);

  const handleClick = () => {
    if (isPlaying) {
      if (isPaused) {
        togglePause();
      } else {
        stopSpeech();
      }
    } else {
      startSpeech();
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleClick}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs transition-all cursor-pointer"
        style={{
          fontFamily: 'var(--font-mono)',
          fontWeight: 500,
          background: isPlaying ? 'var(--accent)' : 'var(--secondary)',
          color: isPlaying ? 'var(--accent-foreground)' : 'var(--muted-foreground)',
          border: `1px solid ${isPlaying ? 'var(--accent)' : 'var(--border)'}`,
        }}
      >
        {isLoading ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : isPlaying ? (
          <Square className="w-3 h-3" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
        {isLoading ? 'Loading...' : isPlaying ? 'Stop listening' : 'Listen to this article'}
      </button>

      {isPlaying && !isPaused && (
        <button
          onClick={togglePause}
          className="text-xs text-muted-foreground hover:text-accent transition-colors cursor-pointer"
          style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}
        >
          Pause
        </button>
      )}

      {isPaused && (
        <button
          onClick={togglePause}
          className="text-xs text-accent hover:text-foreground transition-colors cursor-pointer"
          style={{ fontFamily: 'var(--font-mono)', fontWeight: 500 }}
        >
          Resume
        </button>
      )}

      {/* Progress bar */}
      {(isPlaying || progress > 0) && (
        <div
          className="flex-1 h-1 rounded-full overflow-hidden max-w-[120px]"
          style={{ background: 'var(--secondary)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progress}%`, background: 'var(--accent)' }}
          />
        </div>
      )}
    </div>
  );
}
