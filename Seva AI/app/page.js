"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useActivity } from '@/context/ActivityContext';

export default function HomePage() {
  const router = useRouter();
  const { updateSession, addRecord } = useActivity();
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('');
  const fileInputRef = useRef(null);

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [showVoiceBox, setShowVoiceBox] = useState(false);
  const recognitionRef = useRef(null);
  const baseTextRef = useRef('');

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Speech recognition is not supported in this browser. Please type your symptoms manually.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.continuous = true;
    recognition.interimResults = true;

    // Save whatever text was already there before we start listening again
    baseTextRef.current = transcript ? transcript + ' ' : '';

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      let currentTranscript = '';
      for (let i = 0; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      setTranscript(baseTextRef.current + currentTranscript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const handleManualTyping = (e) => {
    setTranscript(e.target.value);
    // If they start typing, we should stop the current speech recognition 
    // so it doesn't overwrite what they just typed with old audio history.
    if (isListening) {
      recognitionRef.current?.stop();
    }
  };

  const handleVoiceClick = () => {
    setShowVoiceBox(true);
    if (!isListening && !transcript) {
      startListening();
    }
  };

  const handleAnalysis = async (type) => {
    let inputToAnalyze = "";

    if (type === 'voice') {
      if (!transcript.trim()) {
        alert("Please speak or type your symptoms first.");
        return;
      }
      inputToAnalyze = transcript;
      if (isListening) recognitionRef.current?.stop();
    } else if (type === 'image') {
      const file = fileInputRef.current?.files?.[0];
      if (!file) return;

      // Convert file to base64
      inputToAnalyze = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
      });
    }

    setLoading(true);
    setMode(type);
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ type, input: inputToAnalyze }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze symptoms. Please try again.");
      }

      const result = await response.json();
      
      // Update the global session context
      updateSession({
        ...result,
        language: 'English'
      });
      
      // Also add to records
      addRecord({
        id: Date.now(),
        date: new Date().toLocaleDateString(),
        type: type === 'voice' ? 'Voice Triage' : 'Image Analysis',
        diagnosis: result.diagnosis,
        medication: result.medicationSuggestion
      });

      router.push('/consultation');
    } catch (error) {
      alert(error.message);
      setLoading(false);
    }
  };


  const handleImageClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
      await handleAnalysis('image');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] p-6 flex flex-col items-center justify-center max-w-6xl mx-auto">
      {/* Hidden file input for image uploads */}
      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-slate-900/60 border border-slate-700/50 backdrop-blur-md rounded-2xl p-10 w-full max-w-2xl">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-500 mb-6"></div>
          <p className="text-xl text-white font-medium">
            {mode === 'voice' ? 'Analyzing your symptoms...' : 'Processing your image...'}
          </p>
          <p className="text-sm text-slate-300 mt-2 text-center max-w-md">
            Our AI is carefully evaluating the information to provide the best possible guidance.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8 w-full mt-12">
          {/* Voice Card */}
          <div className="bg-[#1e293b]/60 border border-slate-700/50 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center text-center shadow-xl relative min-h-[400px]">
            <div className="flex items-center gap-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
              </svg>
              <h2 className="text-3xl font-bold text-white tracking-wide">Speak Symptoms</h2>
            </div>
            
            {!showVoiceBox ? (
              <>
                <p className="text-slate-300 mb-12 text-lg">
                  Describe your symptoms in your local language. We'll analyze them for you.
                </p>
                <div 
                  className="w-32 h-32 bg-[#ffcc00] rounded-full flex items-center justify-center mb-12 shadow-[0_0_30px_rgba(255,204,0,0.4)] cursor-pointer hover:scale-105 transition-all" 
                  onClick={handleVoiceClick}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="black" className="w-12 h-12">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                  </svg>
                </div>
              </>
            ) : (
              <div className="w-full flex flex-col flex-1">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    {isListening ? (
                      <><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Listening...</>
                    ) : (
                      "Microphone is off"
                    )}
                  </span>
                  <button 
                    onClick={startListening} 
                    className={`p-2 rounded-full transition-colors ${isListening ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill={isListening ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
                    </svg>
                  </button>
                </div>
                
                <textarea
                  value={transcript}
                  onChange={handleManualTyping}
                  placeholder="Speak or type your symptoms here..."
                  className="w-full flex-1 min-h-[120px] bg-slate-900/50 border border-slate-600 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:border-brand-blue resize-none mb-6"
                />
                
                <div className="flex gap-4 mt-auto">
                  <button 
                    onClick={() => {
                      setShowVoiceBox(false);
                      setTranscript('');
                      if (isListening) recognitionRef.current?.stop();
                    }}
                    className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => handleAnalysis('voice')}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#a18617] hover:bg-[#b59922] text-black font-bold py-3 px-4 rounded-lg transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                    Send
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Image Card */}
          <div className="bg-[#1e293b]/60 border border-slate-700/50 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center text-center shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
              </svg>
              <h2 className="text-3xl font-bold text-white tracking-wide">Upload Symptoms</h2>
            </div>
            <p className="text-slate-300 mb-8 text-lg">
              Upload a photo of a skin rash or other visual symptom for analysis.
            </p>

            <div 
              onClick={handleImageClick}
              className="w-full border-2 border-dashed border-slate-600/60 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#ffcc00]/50 hover:bg-slate-800/30 transition-colors mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#ffcc00" className="w-12 h-12 mb-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
              <span className="text-white font-medium">Upload</span>
            </div>

            <div className="flex gap-4 w-full mb-10">
              <button 
                onClick={handleImageClick}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white border border-slate-600 py-3 rounded-lg transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
                Upload
              </button>
              <button 
                onClick={handleImageClick}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white border border-slate-600 py-3 rounded-lg transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                </svg>
                Use Camera
              </button>
            </div>

            <button 
              onClick={() => {
                if (fileInputRef.current && fileInputRef.current.files.length > 0) {
                  handleAnalysis('image');
                } else {
                  handleImageClick();
                }
              }}
              className="mt-auto flex items-center justify-center gap-2 bg-[#a18617] hover:bg-[#b59922] text-black font-semibold py-3 px-8 rounded-lg transition-colors w-full sm:w-auto min-w-[200px]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>
              Analyze Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
