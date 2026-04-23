"use client";

import { useActivity } from '@/context/ActivityContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RecordsPage() {
  const { sessionData } = useActivity();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('history');

  return (
    <div className="min-h-screen p-6 max-w-4xl mx-auto">
      <header className="flex justify-between items-center mb-8 pt-12">
        <button 
          onClick={() => router.push('/')}
          className="text-slate-200 flex items-center hover:text-white drop-shadow-md transition-colors bg-slate-900/50 px-4 py-2 rounded-lg backdrop-blur-sm border border-slate-700/50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </button>
        <h1 className="text-3xl font-bold text-white drop-shadow-lg bg-slate-900/50 px-6 py-2 rounded-xl backdrop-blur-sm border border-slate-700/50">Digital Health Vault</h1>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button 
            className={`flex-1 py-4 text-center font-semibold transition-colors ${activeTab === 'history' ? 'border-b-2 border-brand-blue text-brand-blue bg-blue-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('history')}
          >
            Medical History
          </button>
          <button 
            className={`flex-1 py-4 text-center font-semibold transition-colors ${activeTab === 'prescriptions' ? 'border-b-2 border-brand-green text-brand-green bg-green-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('prescriptions')}
          >
            Prescriptions
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'history' && (
            <div>
              {sessionData.records.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p>No medical history found.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {sessionData.records.map((record, idx) => (
                    <div key={record.id} className="border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-md font-medium">{record.date}</span>
                          <span className="bg-blue-50 text-brand-blue text-xs px-2 py-1 rounded-md font-medium">{record.type}</span>
                        </div>
                        <h4 className="text-lg font-bold text-gray-800">{record.diagnosis}</h4>
                      </div>
                      <button className="text-brand-blue font-medium text-sm hover:underline flex items-center">
                        View Details
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div>
               {sessionData.records.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <p>No prescriptions found.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {sessionData.records.filter(r => r.medication).map((record, idx) => (
                    <div key={record.id} className="bg-green-50 border border-green-100 rounded-xl p-5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M11 2v4c0 1.1-.9 2-2 2H5v12a2 2 0 002 2h14a2 2 0 002-2V4a2 2 0 00-2-2h-10zm-6 8h4c0-2.21 1.79-4 4-4V2H7a2 2 0 00-2 2v6zm8 4h-2v2h2v-2zm0-4h-2v2h2v-2zm4 4h-2v2h2v-2zm0-4h-2v2h2v-2z" />
                        </svg>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-gray-500 text-xs font-medium">{record.date}</span>
                        <span className="text-xs text-gray-400">&bull;</span>
                        <span className="text-gray-500 text-xs font-medium">{record.diagnosis}</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">Suggested Medication</h4>
                      <p className="text-green-800 font-medium">{record.medication}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
