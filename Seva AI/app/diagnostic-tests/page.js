"use client";

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useActivity } from '@/context/ActivityContext';

export default function DiagnosticTestsPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setResult(null);

    try {
      // Convert file to base64
      const base64Data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
      });

      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'image', input: base64Data }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`Failed to analyze: ${errorData.details || errorData.error || response.statusText}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] p-6 flex flex-col items-center max-w-4xl mx-auto pt-12">
      <div className="w-full bg-[#1e293b]/80 border border-slate-700/50 backdrop-blur-md rounded-2xl p-10 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-wide">AI Report Analysis</h1>
            <p className="text-slate-400 mt-2 text-lg">Upload your medical report and our AI will explain it simply.</p>
          </div>
          <button 
            onClick={() => router.push('/')}
            className="hidden sm:flex text-slate-300 hover:text-white items-center gap-2 transition-colors border border-slate-600 px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back Home
          </button>
        </div>

        {/* Upload New File Section */}
        {!result && !loading && (
          <div>
            <div className="bg-slate-900/40 rounded-xl p-8 border-2 border-dashed border-slate-600 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-slate-400 mx-auto mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <p className="text-slate-300 mb-6">Upload blood test results, X-rays, or other medical documents for AI analysis.</p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <label className="cursor-pointer flex items-center justify-center gap-2 bg-[#0f172a] hover:bg-[#1e293b] text-white border border-slate-600 py-3 px-6 rounded-lg transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                  </svg>
                  Select File
                  <input type="file" className="hidden" accept="image/*,.pdf" onChange={handleFileUpload} />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-blue mb-4"></div>
            <p className="text-white text-lg">Analyzing your report with Gemini AI...</p>
          </div>
        )}

        {/* Results Section */}
        {result && !loading && (
          <div className="bg-slate-900/40 rounded-xl p-8 border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Analysis Results</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-sm text-slate-400 uppercase tracking-wider mb-1">Simple Explanation</h3>
                <p className="text-lg text-white font-medium">{result.diagnosis}</p>
              </div>
              
              <div>
                <h3 className="text-sm text-slate-400 uppercase tracking-wider mb-1">Home Remedies & Suggestions</h3>
                <p className="text-slate-300">{result.homeRemedy}</p>
              </div>

              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mt-6">
                <p className="text-red-400 text-sm font-medium">
                  <strong>Warning:</strong> AI can make mistakes. This analysis is for informational purposes only and does not replace professional medical advice. Always verify with a certified doctor.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-700/50 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => router.push('/consult-doctor')}
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-green hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-colors shadow-lg"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Consult a Doctor Now
                </button>
                <button 
                  onClick={() => setResult(null)}
                  className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors border border-slate-600"
                >
                  Analyze Another
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
