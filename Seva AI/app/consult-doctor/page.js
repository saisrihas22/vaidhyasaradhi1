"use client";

import { useRouter } from 'next/navigation';

export default function ConsultDoctorPage() {
  const router = useRouter();

  const doctors = [
    {
      id: 1,
      name: "Dr. Venkat Rao",
      specialty: "General Physician",
      experience: "15+ Years",
      languages: "English, Telugu, Hindi",
      contact: "7386028633",
      availability: "Available Now",
      image: "https://thumbs.dreamstime.com/b/african-american-man-male-doctor-27757329.jpg"
    },
    {
      id: 2,
      name: "Dr. Sneha Reddy",
      specialty: "Dermatologist",
      experience: "8+ Years",
      languages: "English, Telugu",
      contact: "7386028633",
      availability: "Available in 30 mins",
      image: "https://thumbs.dreamstime.com/b/young-female-doctor-20940545.jpg"
    },
    {
      id: 3,
      name: "Dr. Vikram Singh",
      specialty: "Pediatrician",
      experience: "12+ Years",
      languages: "English, Hindi",
      contact: "7386028633",
      availability: "Available Tomorrow",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80"
    }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] p-6 flex flex-col items-center max-w-5xl mx-auto pt-12">
      <div className="w-full bg-[#1e293b]/80 border border-slate-700/50 backdrop-blur-md rounded-2xl p-10 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white tracking-wide">Consult a Doctor</h1>
            <p className="text-slate-400 mt-2 text-lg">Connect with certified medical professionals in your language.</p>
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

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="bg-slate-900/60 rounded-xl overflow-hidden border border-slate-700 hover:border-brand-blue transition-colors flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-full object-cover border-2 border-slate-600" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{doc.name}</h3>
                    <p className="text-brand-blue font-medium text-sm">{doc.specialty}</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-slate-300 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Experience: {doc.experience}
                  </div>
                  <div className="flex items-center gap-2 text-slate-300 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                    {doc.languages}
                  </div>
                  <div className="flex items-center gap-2 text-slate-300 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-green-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {doc.availability}
                  </div>
                </div>
              </div>
              
              <div className="p-4 bg-slate-800/50 border-t border-slate-700 flex flex-col gap-3">
                <a href={`tel:${doc.contact}`} className="flex w-full items-center justify-center gap-2 bg-brand-blue hover:bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.864-1.04l-3.202-.457a1.125 1.125 0 00-1.21.502l-1.106 1.547a11.042 11.042 0 01-5.516-5.516l1.547-1.106a1.125 1.125 0 00.502-1.21l-.457-3.202c-.074-.513-.524-.864-1.04-.864H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  Call {doc.contact}
                </a>
                <a href={`https://wa.me/91${doc.contact}`} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 bg-brand-green hover:bg-green-600 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
