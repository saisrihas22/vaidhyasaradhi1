"use client";

import { useActivity } from '@/context/ActivityContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ConsultationPage() {
  const { sessionData } = useActivity();
  const router = useRouter();

  useEffect(() => {
    if (!sessionData.diagnosis) {
      router.push('/');
    }
  }, [sessionData, router]);

  if (!sessionData.diagnosis) return null;

  return (
    <div className="min-h-screen p-6 max-w-3xl mx-auto">
      <header className="flex justify-between items-center mb-8">
        <button 
          onClick={() => router.push('/')}
          className="text-gray-600 flex items-center hover:text-brand-dark"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back
        </button>
        <h1 className="text-xl font-semibold text-gray-800">Diagnosis Summary</h1>
      </header>

      <div className="bg-white rounded-2xl shadow-sm p-8 mb-8 border border-gray-100">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{sessionData.diagnosis}</h2>
            <p className="text-brand-dark font-medium mt-1">AI Confidence: {sessionData.confidence}</p>
          </div>
          <div className="bg-blue-50 text-brand-blue px-4 py-1 rounded-full text-sm font-semibold">
            {sessionData.language}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-yellow-50 p-5 rounded-xl">
            <h3 className="font-semibold text-yellow-800 mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home Remedy
            </h3>
            <p className="text-gray-700">{sessionData.homeRemedy}</p>
          </div>

          <div className="bg-green-50 p-5 rounded-xl">
            <h3 className="font-semibold text-green-800 mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              Medication Suggestion
            </h3>
            <p className="text-gray-700">{sessionData.medicationSuggestion}</p>
          </div>

          <div className="bg-red-50 p-5 rounded-xl">
            <h3 className="font-semibold text-red-800 mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Precautions
            </h3>
            <p className="text-gray-700">{sessionData.precautions}</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 text-white p-8 rounded-2xl shadow-lg">
        <h3 className="text-xl font-bold mb-2">Need Professional Help?</h3>
        <p className="text-slate-300 mb-6">Connect with a registered doctor for a verified prescription and consultation.</p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex justify-center items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            WhatsApp Chat
          </button>
          <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors flex justify-center items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Voice Call
          </button>
        </div>
      </div>
    </div>
  );
}
