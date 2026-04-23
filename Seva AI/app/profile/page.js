"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useActivity } from '@/context/ActivityContext';

export default function ProfilePage() {
  const router = useRouter();
  const { profileImage, setProfileImage } = useActivity();
  const [isEditing, setIsEditing] = useState(false);
  
  // Profile Data State
  const [profileData, setProfileData] = useState({
    fullName: "Srihas",
    phone: "7386028633",
    email: "srihas@example.com",
    village: "palakurty",
    address: "12-34, Main Street, palakurty, Telangana 506317",
    bloodGroup: "O+",
    emergencyContact: "9876543210 (Brother)",
    history: "Asthma (Childhood), Mild Hypertension, Allergic to Penicillin"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would normally send the updated profileData to your backend API
    alert("Profile saved successfully!");
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] p-6 flex flex-col items-center max-w-4xl mx-auto pt-12">
      <div className="w-full bg-[#1e293b]/80 border border-slate-700/50 backdrop-blur-md rounded-2xl p-10 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 pb-6 mb-8">
          <h1 className="text-4xl font-bold text-white tracking-wide">User Profile</h1>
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

        {/* Profile Picture Section */}
        <div className="flex flex-col items-center justify-center mb-10">
          <div className="relative group">
            <img
              className="h-32 w-32 rounded-full object-cover border-4 border-slate-600 shadow-lg"
              src={profileImage}
              alt="Srihas Profile"
            />
            {isEditing && (
              <label className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                </svg>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            )}
          </div>
          {isEditing && <p className="mt-3 text-brand-blue font-medium cursor-pointer hover:underline">Change Profile Picture</p>}
        </div>

        {/* User Details Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Full Name</p>
            {isEditing ? (
              <input type="text" name="fullName" value={profileData.fullName} onChange={handleChange} className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" />
            ) : (
              <p className="text-xl text-white font-semibold">{profileData.fullName}</p>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Phone Number</p>
            {isEditing ? (
              <input type="text" name="phone" value={profileData.phone} onChange={handleChange} className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" />
            ) : (
              <p className="text-xl text-white font-semibold">{profileData.phone}</p>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Email ID</p>
            {isEditing ? (
              <input type="email" name="email" value={profileData.email} onChange={handleChange} className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" />
            ) : (
              <p className="text-lg text-white font-medium">{profileData.email} <span className="text-xs text-slate-500 ml-2">(Optional)</span></p>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Village Name</p>
            {isEditing ? (
              <input type="text" name="village" value={profileData.village} onChange={handleChange} className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" />
            ) : (
              <p className="text-lg text-white font-medium">{profileData.village}</p>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50 md:col-span-2">
            <p className="text-sm text-slate-400 mb-1">Full Address</p>
            {isEditing ? (
              <textarea name="address" value={profileData.address} onChange={handleChange} rows="2" className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue"></textarea>
            ) : (
              <p className="text-lg text-white font-medium">{profileData.address}</p>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Blood Group</p>
            {isEditing ? (
              <input type="text" name="bloodGroup" value={profileData.bloodGroup} onChange={handleChange} className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" />
            ) : (
              <div className="flex items-center gap-2">
                <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-md font-bold text-lg">{profileData.bloodGroup}</span>
              </div>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50">
            <p className="text-sm text-slate-400 mb-1">Emergency Contact</p>
            {isEditing ? (
              <input type="text" name="emergencyContact" value={profileData.emergencyContact} onChange={handleChange} className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" />
            ) : (
              <p className="text-lg text-white font-medium">{profileData.emergencyContact}</p>
            )}
          </div>

          <div className="bg-slate-900/40 p-5 rounded-xl border border-slate-700/50 md:col-span-2">
            <p className="text-sm text-slate-400 mb-2">Previous Diseases / Medical History</p>
            {isEditing ? (
              <textarea name="history" value={profileData.history} onChange={handleChange} rows="3" className="w-full bg-slate-800 text-white rounded p-2 border border-slate-600 focus:outline-none focus:border-brand-blue" placeholder="Comma separated list of diseases..."></textarea>
            ) : (
              <div className="flex flex-wrap gap-2">
                {profileData.history.split(',').map((item, idx) => (
                  <span key={idx} className="bg-slate-800 text-slate-300 px-3 py-1.5 rounded-md text-sm border border-slate-600">{item.trim()}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-10 flex justify-end">
          {isEditing ? (
            <div className="flex gap-4">
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white px-6 py-3 transition-colors">Cancel</button>
              <button onClick={handleSave} className="flex items-center gap-2 bg-brand-green hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Save Profile
              </button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 bg-brand-blue hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
              </svg>
              Edit Profile
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
