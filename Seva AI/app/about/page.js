"use client";

import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="min-h-[calc(100vh-4rem)] p-6 flex flex-col items-center max-w-4xl mx-auto pt-12">
      <div className="w-full bg-[#1e293b]/80 border border-slate-700/50 backdrop-blur-md rounded-2xl p-10 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-wide">About Vaidhya Saradhi</h1>
            <p className="text-slate-400 mt-2 text-lg">AI-Assisted Healthcare for Rural Empowerment</p>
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

        {/* Content */}
        <div className="space-y-8 text-slate-200 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-semibold text-brand-blue mb-3">Our Purpose</h2>
            <p>
              Vaidhya Saradhi was built with a clear mission: to democratize access to essential healthcare information and initial triage for communities in rural and underserved areas. We recognize the barriers many face when trying to consult a medical professional, whether due to geographic distance, language barriers, or lack of immediate resources.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-brand-green mb-3">Use Cases</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Symptom Triage:</strong> Users can speak their symptoms in their local language, and our integrated AI will interpret the text to provide immediate, understandable guidance.</li>
              <li><strong>Image Analysis:</strong> By uploading a photo of a visible symptom, such as a skin rash, the platform delivers a fast preliminary analysis and home remedy suggestions.</li>
              <li><strong>Empowering Locals:</strong> It serves as a tool for local healthcare workers or individuals to get a quick second opinion or direction before making the journey to a physical clinic.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-yellow-500 mb-3">How It Works</h2>
            <p>
              By leveraging cutting-edge Artificial Intelligence (Google Gemini), Vaidhya Saradhi bridges the gap between patient and professional. While it is not a replacement for a certified doctor, it provides vital first-step care, suggesting home remedies, OTC medications, and necessary precautions to keep you safe.
            </p>
          </section>
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-slate-900/60 rounded-xl p-8 border border-slate-700 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">Contact Us</h3>
          <p className="text-slate-400 mb-6">Have questions or want to collaborate? Reach out to us.</p>
          
          <div className="inline-flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400">Name</p>
                <p className="text-lg font-semibold text-white">Beluga</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-10 bg-slate-700"></div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.864-1.04l-3.202-.457a1.125 1.125 0 00-1.21.502l-1.106 1.547a11.042 11.042 0 01-5.516-5.516l1.547-1.106a1.125 1.125 0 00.502-1.21l-.457-3.202c-.074-.513-.524-.864-1.04-.864H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400">Phone</p>
                <p className="text-lg font-semibold text-white">7386028633</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-10 bg-slate-700"></div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400">Email</p>
                <p className="text-lg font-semibold text-white">beluga@example.com</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
