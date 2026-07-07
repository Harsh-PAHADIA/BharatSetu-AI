import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Volume2, Copy, AlertCircle, Loader2, Bot, User } from 'lucide-react';
import { askBharatSetu } from '../ai/civicBrain';
import { useGlobalContext } from '../context/GlobalContext';

export default function AICompanion() {
  const [messages, setMessages] = useState([{ role: 'ai', text: 'Namaste! I am BharatSetu AI. How can I assist you with government services today?' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const { language } = useGlobalContext();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userQuery = input;
    setInput('');
    setError(null);
    setMessages(prev => [...prev, { role: 'user', text: userQuery }]);
    setLoading(true);

    try {
      const response = await askBharatSetu(userQuery, language);
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (err) {
      setError("Failed to connect to BharatSetu AI. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'Hindi' ? 'hi-IN' : language === 'Tamil' ? 'ta-IN' : language === 'Bengali' ? 'bn-IN' : 'en-IN';
    
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.onerror = (event) => {
      console.error("Speech Recognition Error", event.error);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleTextToSpeech = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto glass-card overflow-hidden">
      <div className="bg-primary-saffron text-white p-4 font-bold flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bot />
          <span>BharatSetu AI Assistant</span>
        </div>
        <span className="text-sm bg-white/20 px-2 py-1 rounded-full">{language} Mode</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex space-x-2 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-primary-blue text-white' : 'bg-primary-green text-white'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary-blue text-white rounded-tr-none' : 'bg-white dark:bg-slate-700 dark:text-white shadow-sm border border-slate-100 dark:border-slate-600 rounded-tl-none'}`}>
                <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                {msg.role === 'ai' && (
                  <div className="flex items-center space-x-2 mt-3 pt-2 border-t border-slate-200 dark:border-slate-600">
                    <button onClick={() => copyToClipboard(msg.text)} className="p-1 hover:text-primary-saffron transition" title="Copy">
                      <Copy size={16} />
                    </button>
                    <button onClick={() => handleTextToSpeech(msg.text)} className="p-1 hover:text-primary-green transition" title="Listen">
                      <Volume2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-700 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center space-x-2 text-slate-500">
              <Loader2 className="animate-spin" size={20} />
              <span>Analyzing intent and drafting response...</span>
            </div>
          </div>
        )}
        {error && (
          <div className="flex items-center justify-center p-3 bg-red-100 text-red-700 rounded-lg space-x-2">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white/50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
        <form onSubmit={handleSend} className="flex items-end space-x-2 relative">
          <button 
            type="button" 
            onClick={handleVoiceInput}
            className={`p-3 rounded-full transition ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'}`}
            title="Voice Input"
          >
            <Mic size={20} />
          </button>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Type your query..."
            className="flex-1 max-h-32 min-h-[50px] p-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-2 focus:ring-primary-saffron focus:outline-none resize-none"
            rows={1}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || loading}
            className="p-3 bg-primary-blue text-white rounded-full hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
