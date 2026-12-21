import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Globe,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

const SUGGESTED_QUESTIONS = [
  'What tech stack does she use?',
  'What did she build at AXIOM Techguru?',
  'Tell me about her projects.',
  'Has she worked on backend APIs?',
  'What is she learning right now?',
];

const LANGUAGES = ['Auto', 'English', 'Hindi', 'Marathi', 'Spanish', 'French', 'German'];

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export const AskVaishnaviAI: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'chat' | 'match'>('chat');
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('Auto');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hey! Ask me anything about Vaishnavi's projects, tech stack, or her work at AXIOM Techguru.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setVoiceError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          mode,
          history: historyPayload,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'model',
            text: data.error || 'Unable to generate a response right now.',
            isError: true,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'model',
          text: 'Network error while reaching Ask My AI.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceInput = () => {
    setVoiceError(null);
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceError('Voice input is not supported in this browser.');
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang =
        language === 'Hindi'
          ? 'hi-IN'
          : language === 'Marathi'
          ? 'mr-IN'
          : language === 'Spanish'
          ? 'es-ES'
          : language === 'French'
          ? 'fr-FR'
          : language === 'German'
          ? 'de-DE'
          : 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript.trim()) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = (event) => {
        setVoiceError(`Voice capture error: ${event.error}`);
        setListening(false);
      };
      rec.onend = () => {
        setListening(false);
      };

      recognitionRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setVoiceError('Unable to start microphone input.');
      setListening(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="launcher"
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(true)}
            aria-label="Open Ask My AI assistant"
            className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F] shadow-xl hover:opacity-95 transition-opacity font-medium text-sm whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>Ask My AI</span>
          </motion.button>
        ) : (
          <motion.div
            key="chatbox"
            role="dialog"
            aria-label="Ask My AI Assistant"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="w-[calc(100vw-2rem)] sm:w-[400px] max-h-[82vh] rounded-2xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#111117] text-[#141418] dark:text-[#F4F3F0] shadow-2xl flex flex-col overflow-hidden origin-bottom-right"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F] flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-semibold text-sm">Ask My AI</h2>
                <p className="text-[11px] text-[#6B6B7A] dark:text-[#9190A3]">
                  Ask about my work
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23]">
                  <Globe className="w-3 h-3 text-[#6D54D6] dark:text-[#B8A9FF]" />
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    aria-label="Assistant response language"
                    className="bg-transparent text-[11px] font-medium focus:outline-none"
                  >
                    {LANGUAGES.map((lang) => (
                      <option key={lang} value={lang} className="bg-white dark:bg-[#16161F]">
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setMessages((prev) => prev.slice(0, 1))}
                  title="Clear conversation"
                  aria-label="Clear conversation history"
                  className="p-1.5 rounded-lg text-[#52525E] dark:text-[#A4A3B3] hover:bg-black/5 dark:hover:bg-white/6"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Minimize Ask My AI"
                  className="p-1.5 rounded-lg text-[#52525E] dark:text-[#A4A3B3] hover:bg-black/5 dark:hover:bg-white/6"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mode Switcher: Chat vs Role / Idea Match */}
            <div className="px-4 py-2 border-b border-black/6 dark:border-white/8 bg-[#F8F7F4] dark:bg-[#13131A] flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMode('chat')}
                className={`flex-1 py-1.5 text-[11px] font-medium rounded-lg transition-colors ${
                  mode === 'chat'
                    ? 'bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]'
                    : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                }`}
              >
                Q&amp;A Chat
              </button>
              <button
                type="button"
                onClick={() => setMode('match')}
                className={`flex-1 py-1.5 text-[11px] font-medium rounded-lg transition-colors ${
                  mode === 'match'
                    ? 'bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]'
                    : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                }`}
              >
                Role / Idea Match
              </button>
            </div>

            {/* Messages with animated entry */}
            <div ref={scrollRef} className="p-4 space-y-3 overflow-y-auto flex-1 min-h-[240px] max-h-[380px]">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]'
                          : msg.isError
                          ? 'border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300'
                          : 'bg-white dark:bg-[#191922] border border-black/8 dark:border-white/10 text-[#141418] dark:text-[#F4F3F0]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white dark:bg-[#191922] border border-black/8 dark:border-white/10 text-xs text-[#52525E] dark:text-[#A4A3B3]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6D54D6] dark:text-[#B8A9FF]" />
                    <span>Thinking...</span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Suggested Questions */}
            <div className="px-3 py-2 border-t border-black/6 dark:border-white/8 flex gap-1.5 overflow-x-auto">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  disabled={loading}
                  className="px-2.5 py-1 text-[11px] rounded-lg border border-black/10 dark:border-white/12 bg-white dark:bg-[#16161F] text-[#3E3E48] dark:text-[#C5C4D1] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] whitespace-nowrap shrink-0 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {voiceError && (
              <div className="px-4 py-1.5 text-[11px] text-red-600 dark:text-red-300 bg-red-500/5 border-t border-red-500/20">
                {voiceError}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F] flex items-center gap-2"
            >
              <button
                type="button"
                onClick={toggleVoiceInput}
                aria-label={listening ? 'Stop voice input' : 'Start voice input'}
                className={`p-2 rounded-xl border transition-colors shrink-0 ${
                  listening
                    ? 'border-red-500 bg-red-500/10 text-red-500'
                    : 'border-black/10 dark:border-white/12 text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                }`}
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  mode === 'match'
                    ? 'Paste a role or project idea to match with my skills...'
                    : 'Ask about skills, experience, projects...'
                }
                aria-label="Ask My AI message input"
                className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#111117] focus:outline-none focus:ring-2 focus:ring-[#6D54D6] dark:focus:ring-[#B8A9FF]"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="p-2.5 rounded-xl bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F] disabled:opacity-45 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
